import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { createSessionRecord, generateToken, verifyPassword } from '@/lib/auth';
import { loginSchema } from '@/lib/validations';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { ADMIN_PANEL_ROLES, getPortalHome } from '@/lib/rbac';
import { isAdminHost } from '@/lib/adminHost';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`login:${ip}`, 20, 15 * 60 * 1000);
    if (!rate.allowed) {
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

    const { email, password } = parsed.data;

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
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    if (user.status === 'SUSPENDED') {
      return NextResponse.json(
        { error: 'Your account has been suspended. Please contact support.' },
        { status: 403 }
      );
    }

    if (user.status === 'DEACTIVATED') {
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

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      await prisma.auditLog
        .create({
          data: {
            userId: user.id,
            action: 'LOGIN_FAILED',
            entity: 'User',
            entityId: user.id,
            ipAddress: ip,
          },
        })
        .catch(() => {});
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // Staff with admin-panel roles sign in only on the admin site, and nobody else does.
    // Same message as a bad password, so the response reveals nothing about the account.
    if (isAdminHost(request.headers.get('host')) !== ADMIN_PANEL_ROLES.includes(user.role)) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const token = generateToken({ userId: user.id, role: user.role });
    await createSessionRecord({
      userId: user.id,
      token,
      userAgent: request.headers.get('user-agent'),
      ipAddress: ip,
    });

    await prisma.auditLog
      .create({
        data: {
          userId: user.id,
          action: 'LOGIN_SUCCESS',
          entity: 'User',
          entityId: user.id,
          ipAddress: ip,
          metadata: { role: user.role },
        },
      })
      .catch(() => {});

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
      maxAge: 7 * 24 * 60 * 60,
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
