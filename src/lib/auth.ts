import bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'node:crypto';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { cookies } from 'next/headers';
import prisma from './db';
import type { User, UserRole } from '@prisma/client';
import { ADMIN_PANEL_ROLES, hasPermission, type Permission } from './rbac';

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV !== 'production') {
      return 'gma-dev-fallback-secret-32chars!!';
    }
    throw new Error('JWT_SECRET must be configured with at least 32 characters.');
  }
  return secret;
}

const JWT_EXPIRY = (process.env.JWT_EXPIRY || '7d') as SignOptions['expiresIn'];
const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || '12', 10);

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/** Admin-panel sessions are shorter than ordinary ones and also expire when idle. */
export const ADMIN_SESSION_HOURS = parseInt(process.env.ADMIN_SESSION_HOURS || '12', 10);
export const ADMIN_IDLE_MINUTES = parseInt(process.env.ADMIN_IDLE_MINUTES || '60', 10);

export function isAdminRole(role: UserRole): boolean {
  return ADMIN_PANEL_ROLES.includes(role);
}

export function generateToken(payload: { userId: string; role: UserRole }): string {
  const expiresIn = isAdminRole(payload.role) ? `${ADMIN_SESSION_HOURS}h` : JWT_EXPIRY;
  return jwt.sign(payload, getJwtSecret(), { expiresIn: expiresIn as SignOptions['expiresIn'] });
}

export function verifyToken(token: string): { userId: string; role: UserRole } | null {
  try {
    return jwt.verify(token, getJwtSecret()) as { userId: string; role: UserRole };
  } catch {
    return null;
  }
}

export function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

export async function createSessionRecord(params: {
  userId: string;
  token: string;
  role?: UserRole;
  userAgent?: string | null;
  ipAddress?: string | null;
}) {
  try {
    const lifetimeMs =
      params.role && isAdminRole(params.role) ? ADMIN_SESSION_HOURS * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000;
    const expiresAt = new Date(Date.now() + lifetimeMs);
    await prisma.session.create({
      data: {
        userId: params.userId,
        token: hashSessionToken(params.token),
        userAgent: params.userAgent?.slice(0, 500) ?? null,
        ipAddress: params.ipAddress?.slice(0, 64) ?? null,
        expiresAt,
      },
    });
  } catch {
    // Non-fatal if session log cannot be written
  }
}

export async function revokeSessionByToken(token: string | undefined) {
  if (!token) return;
  try {
    await prisma.session.deleteMany({
      where: { token: hashSessionToken(token) },
    });
  } catch {
    // Non-fatal
  }
}

async function touchAdminSession(token: string): Promise<boolean> {
  const session = await prisma.session.findUnique({
    where: { token: hashSessionToken(token) },
    select: { id: true, expiresAt: true, lastSeenAt: true },
  });
  if (!session) return false;
  const now = Date.now();
  const idleLimitMs = ADMIN_IDLE_MINUTES * 60 * 1000;
  if (session.expiresAt.getTime() <= now || now - session.lastSeenAt.getTime() > idleLimitMs) {
    await prisma.session.deleteMany({ where: { id: session.id } }).catch(() => {});
    return false;
  }
  if (now - session.lastSeenAt.getTime() > 60_000) {
    await prisma.session.update({ where: { id: session.id }, data: { lastSeenAt: new Date(now) } }).catch(() => {});
  }
  return true;
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;
    if (!token) return null;

    const decoded = verifyToken(token);
    if (!decoded) return null;

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId, status: 'ACTIVE' },
    });
    if (!user) return null;

    // Admin-panel accounts need a live server-side session (revocable, expires when idle).
    if (isAdminRole(user.role) && !(await touchAdminSession(token))) return null;

    return user;
  } catch {
    return null;
  }
}

export async function requireAuth(allowedRoles?: UserRole[]): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('UNAUTHORIZED');
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    throw new Error('FORBIDDEN');
  }
  return user;
}

export async function requirePermission(permission: Permission): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('UNAUTHORIZED');
  }
  if (!hasPermission(user.role, permission)) {
    throw new Error('FORBIDDEN');
  }
  return user;
}

export function generateVerifyToken(): string {
  return crypto.randomUUID();
}

export function generateResetToken(): string {
  return randomBytes(32).toString('hex');
}

export function hashResetToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
