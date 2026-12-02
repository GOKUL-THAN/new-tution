import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import {
  createSessionRecord,
  generateToken,
  generateVerifyToken,
  hashPassword,
} from '@/lib/auth';
import { registerSchema } from '@/lib/validations';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { getPortalHome } from '@/lib/rbac';
import { createNotification } from '@/lib/notifications';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`register:${ip}`, 10, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many registration attempts. Please try again later.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { firstName, lastName, email, password, phone, role, stream, school, boardId, classId } =
      parsed.data;

    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) {
      return NextResponse.json(
        { error: 'An account already exists for this email address.' },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const verifyToken = generateVerifyToken();
    const verifyExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const user = await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          firstName,
          lastName,
          email,
          phone: phone || null,
          passwordHash,
          role,
          status: 'ACTIVE',
          emailVerified: false,
          verifyToken,
          verifyExpiry,
          ...(role === 'STUDENT'
            ? {
                studentProfile: {
                  create: {
                    stream: stream || null,
                    school: school || null,
                    boardId: boardId || null,
                    classId: classId || null,
                  },
                },
              }
            : {
                parentProfile: {
                  create: {},
                },
              }),
        },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          status: true,
        },
      });

      await tx.auditLog.create({
        data: {
          userId: created.id,
          action: 'USER_REGISTER',
          entity: 'User',
          entityId: created.id,
          ipAddress: ip,
          metadata: { role },
        },
      });

      return created;
    }, { maxWait: 10000, timeout: 20000 });

    await createNotification({
      userId: user.id,
      title: 'Welcome to Global Minds Academy',
      message:
        role === 'PARENT'
          ? 'Your parent account is ready. Link your child in the Parent Portal to track progress, attendance, and test results.'
          : 'Your student account is ready. Start with the Diagnostic Test or explore Practice Hub and Courses.',
      type: 'SUCCESS',
      category: 'SYSTEM',
      link: getPortalHome(user.role),
    });

    const token = generateToken({ userId: user.id, role: user.role });
    await createSessionRecord({
      userId: user.id,
      token,
      userAgent: request.headers.get('user-agent'),
      ipAddress: ip,
    });

    const response = NextResponse.json(
      {
        message: 'Account created successfully',
        user,
        redirectTo: getPortalHome(user.role),
      },
      { status: 201 }
    );

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ error: 'Failed to create account. Please try again.' }, { status: 500 });
  }
}
