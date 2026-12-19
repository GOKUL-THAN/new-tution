import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { createSessionRecord, generateToken, isAdminRole, ADMIN_SESSION_HOURS, verifyPassword } from '@/lib/auth';
import { loginSchema } from '@/lib/validations';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { ADMIN_PANEL_ROLES, getPortalHome } from '@/lib/rbac';
import { isAdminAllowedOnHost, isAdminHost } from '@/lib/adminHost';
import { hashBackupCode, notifyAdmins, recordAudit } from '@/lib/audit';
import { decryptField } from '@/lib/crypto';
import { verifyTotp } from '@/lib/totp';

export const dynamic = 'force-dynamic';

const MAX_FAILED_ATTEMPTS = parseInt(process.env.LOGIN_MAX_ATTEMPTS || '5', 10);
const LOCKOUT_MINUTES = parseInt(process.env.LOGIN_LOCKOUT_MINUTES || '15', 10);

function ipAllowed(ip: string): boolean {
  const allowed = (process.env.ADMIN_ALLOWED_IPS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  return allowed.length === 0 || allowed.includes(ip);
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`login:${ip}`, 20, 15 * 60 * 1000);
    if (!rate.allowed) {
      await recordAudit({
        request, action: 'LOGIN_RATE_LIMITED', entity: 'User', status: 'DENIED',
        metadata: { reason: 'Too many attempts from this address' },
      });
      return NextResponse.json(
        { error: 'Too many login attempts. Please try again in a few minutes.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { email, password, mfaCode } = parsed.data;

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        passwordHash: true,
        role: true,
        status: true,
        emailVerified: true,
        failedLoginCount: true,
        lockedUntil: true,
        mfaEnabled: true,
        mfaSecret: true,
        mfaBackupCodes: true,
      },
    });

    if (!user) {
      await recordAudit({
        request, action: 'LOGIN_FAILED', entity: 'User', status: 'FAILURE',
        metadata: { reason: 'Unknown account', attemptedEmail: email.slice(0, 120) },
      });
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    if (user.status === 'SUSPENDED') {
      await recordAudit({ request, userId: user.id, userRole: user.role, action: 'LOGIN_BLOCKED', entity: 'User', entityId: user.id, status: 'DENIED', metadata: { reason: 'Suspended' } });
      return NextResponse.json(
        { error: 'Your account has been suspended. Please contact support.' },
        { status: 403 }
      );
    }

    if (user.status === 'DEACTIVATED') {
      await recordAudit({ request, userId: user.id, userRole: user.role, action: 'LOGIN_BLOCKED', entity: 'User', entityId: user.id, status: 'DENIED', metadata: { reason: 'Deactivated' } });
      return NextResponse.json(
        { error: 'Your account has been deactivated.' },
        { status: 403 }
      );
    }

    if (user.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Please complete account activation via your setup link before signing in.' },
        { status: 403 }
      );
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      await recordAudit({ request, userId: user.id, userRole: user.role, action: 'LOGIN_BLOCKED', entity: 'User', entityId: user.id, status: 'DENIED', metadata: { reason: 'Account locked' } });
      const minutes = Math.max(1, Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60000));
      return NextResponse.json(
        { error: `Too many failed attempts. This account is locked for about ${minutes} more minute(s).` },
        { status: 423 }
      );
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      const failures = user.failedLoginCount + 1;
      const lock = failures >= MAX_FAILED_ATTEMPTS;
      await prisma.user.update({
        where: { id: user.id },
        data: {
          failedLoginCount: lock ? 0 : failures,
          lockedUntil: lock ? new Date(Date.now() + LOCKOUT_MINUTES * 60 * 1000) : undefined,
        },
      });
      await recordAudit({
        request, userId: user.id, userRole: user.role, action: 'LOGIN_FAILED', entity: 'User', entityId: user.id,
        status: 'FAILURE', metadata: { reason: 'Wrong password', failedAttempts: failures },
      });
      if (lock) {
        await recordAudit({
          request, userId: user.id, userRole: user.role, action: 'ACCOUNT_LOCKED', entity: 'User', entityId: user.id,
          status: 'DENIED', metadata: { lockoutMinutes: LOCKOUT_MINUTES },
        });
        await notifyAdmins({
          title: 'Account locked after failed logins',
          message: `${user.email} (${user.role}) was locked for ${LOCKOUT_MINUTES} minutes after ${MAX_FAILED_ATTEMPTS} failed sign-in attempts from ${ip}.`,
          type: 'WARNING',
          link: '/security',
        });
      }
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // Staff with admin-panel roles can sign in on admin hosts (or dev/vercel preview hosts when
    // ADMIN_HOSTS is unset); non-admin users cannot sign in on dedicated admin.* hosts.
    const requestHost = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
    const isAdminUser = ADMIN_PANEL_ROLES.includes(user.role);
    if (isAdminHost(requestHost) && !isAdminUser) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }
    if (!isAdminHost(requestHost) && isAdminUser && !isAdminAllowedOnHost(requestHost)) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    if (isAdminRole(user.role)) {
      if (!ipAllowed(ip)) {
        await recordAudit({ request, userId: user.id, userRole: user.role, action: 'LOGIN_BLOCKED', entity: 'User', entityId: user.id, status: 'DENIED', metadata: { reason: 'IP address not allowed' } });
        return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
      }

      if (user.mfaEnabled && user.mfaSecret) {
        if (!mfaCode) {
          return NextResponse.json({ error: 'Enter the 6-digit code from your authenticator app.', mfaRequired: true }, { status: 401 });
        }
        const secret = decryptField(user.mfaSecret);
        const backupHash = hashBackupCode(mfaCode);
        const usedBackup = user.mfaBackupCodes.includes(backupHash);
        const codeOk = (secret !== null && verifyTotp(secret, mfaCode)) || usedBackup;
        if (!codeOk) {
          await recordAudit({ request, userId: user.id, userRole: user.role, action: 'MFA_FAILED', entity: 'User', entityId: user.id, status: 'FAILURE' });
          return NextResponse.json({ error: 'That code is not valid. Please try again.', mfaRequired: true }, { status: 401 });
        }
        if (usedBackup) {
          await prisma.user.update({
            where: { id: user.id },
            data: { mfaBackupCodes: user.mfaBackupCodes.filter((c) => c !== backupHash) },
          });
        }
      }
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date(), failedLoginCount: 0, lockedUntil: null },
    });

    const token = generateToken({ userId: user.id, role: user.role });
    await createSessionRecord({
      userId: user.id,
      token,
      role: user.role,
      userAgent: request.headers.get('user-agent'),
      ipAddress: ip,
    });

    await recordAudit({
      request, userId: user.id, userRole: user.role, action: 'LOGIN_SUCCESS', entity: 'User', entityId: user.id,
      metadata: { mfa: user.mfaEnabled },
    });

    const response = NextResponse.json({
      message: 'Login successful',
      redirectTo: getPortalHome(user.role),
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    });

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: (isAdminRole(user.role) ? ADMIN_SESSION_HOURS : 7 * 24) * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
