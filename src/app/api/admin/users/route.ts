import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import prisma from '@/lib/db';
import { generateResetToken, hashPassword, hashResetToken } from '@/lib/auth';
import { recordAudit } from '@/lib/audit';
import { Prisma } from '@prisma/client';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const patchSchema = z.object({
  status: z.enum(['ACTIVE', 'SUSPENDED', 'DEACTIVATED']).optional(),
  role: z.enum(['MENTOR', 'CONTENT_EDITOR', 'ACADEMIC_ADMIN', 'FINANCE_ADMIN', 'SUPER_ADMIN']).optional(),
});

const createStudentSchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z.string().trim().email().toLowerCase(),
  phone: z.string().trim().max(30).optional(),
  courseId: z.string().min(1).optional(),
  role: z.enum(['STUDENT', 'TEACHER']).default('STUDENT'),
});

const userRoles = [
  'STUDENT',
  'PARENT',
  'TEACHER',
  'MENTOR',
  'CONTENT_EDITOR',
  'ACADEMIC_ADMIN',
  'FINANCE_ADMIN',
  'SUPER_ADMIN',
] as const;

export async function GET(request: NextRequest) {
  try {
    await requireAuth(['ACADEMIC_ADMIN', 'SUPER_ADMIN']);

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));
    const limit = Math.min(100, parseInt(searchParams.get('limit') ?? '50', 10));
    const requestedRole = searchParams.get('role');
    const role = userRoles.find((item) => item === requestedRole);
    const status = searchParams.get('status') ?? undefined;
    const search = searchParams.get('q') ?? undefined;

    const where = {
      ...(role ? { role } : {}),
      ...(status ? { status: status as 'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED' | 'PENDING_VERIFICATION' } : {}),
      ...(search ? {
        OR: [
          { firstName: { contains: search, mode: 'insensitive' as const } },
          { lastName: { contains: search, mode: 'insensitive' as const } },
          { email: { contains: search, mode: 'insensitive' as const } },
        ],
      } : {}),
    };

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true, email: true, firstName: true, lastName: true,
          role: true, status: true, emailVerified: true,
          createdAt: true, lastLoginAt: true,
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.user.count({ where }),
    ]);

    return NextResponse.json({
      users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN'))
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAuth(['ACADEMIC_ADMIN', 'SUPER_ADMIN']);
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
    }
    const parsed = createStudentSchema.safeParse(body);

    if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL
    || (process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : null);
    if (!appUrl) {
    console.error('Cannot create student account: NEXT_PUBLIC_APP_URL is not configured.');
    return NextResponse.json({ error: 'Account setup links are not configured.' }, { status: 500 });
    }

    let setupUrl: URL;
    try {
    setupUrl = new URL('/reset-password', appUrl);
    } catch (error) {
    console.error('Cannot create student account: NEXT_PUBLIC_APP_URL is invalid.', error);
    return NextResponse.json({ error: 'Account setup links are not configured.' }, { status: 500 });
    }

    let course: { id: string } | null = null;
    if (parsed.data.courseId && parsed.data.role === 'STUDENT') {
    course = await prisma.course.findFirst({
      where: { id: parsed.data.courseId, status: 'PUBLISHED' },
      select: { id: true },
    });
    if (!course) {
      return NextResponse.json({ error: 'Published course not found.' }, { status: 404 });
    }
    }

    const setupToken = generateResetToken();
    const resetExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const passwordHash = await hashPassword(generateResetToken());

    setupUrl.searchParams.set('token', setupToken);

    const student = await prisma.$transaction(async (transaction) => {
    const created = await transaction.user.create({
      data: {
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        passwordHash,
        role: parsed.data.role,
        status: 'PENDING_VERIFICATION',
        emailVerified: false,
        resetToken: hashResetToken(setupToken),
        resetExpiry,
        ...(parsed.data.role === 'TEACHER' ? { teacherProfile: { create: {} } } : { studentProfile: { create: {} } }),
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        status: true,
      },
    });

    if (course) {
      await transaction.enrolment.create({
        data: { userId: created.id, courseId: course.id },
      });
    }

    return created;
    });

    await recordAudit({
      request, userId: admin.id, userRole: admin.role,
      action: parsed.data.role === 'TEACHER' ? 'CREATE_TEACHER_ACCOUNT' : 'CREATE_STUDENT_ACCOUNT',
      entity: 'User', entityId: student.id,
      next: { email: student.email, role: parsed.data.role, courseId: course?.id ?? null },
    });

    return NextResponse.json({
    student,
    setupUrl: setupUrl.toString(),
    expiresAt: resetExpiry.toISOString(),
    }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && (error.message === 'UNAUTHORIZED' || error.message === 'FORBIDDEN')) {
    return NextResponse.json(
      { error: error.message },
      { status: error.message === 'UNAUTHORIZED' ? 401 : 403 }
    );
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
    return NextResponse.json({ error: 'An account already exists for that email address.' }, { status: 409 });
    }
    console.error('Create student account error:', error);
    return NextResponse.json({ error: 'Failed to create student account.' }, { status: 500 });
  }
}
