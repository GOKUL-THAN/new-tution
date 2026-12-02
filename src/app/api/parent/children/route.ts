import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { createNotification } from '@/lib/notifications';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const linkChildSchema = z.object({
  studentEmail: z.string().trim().email().toLowerCase(),
});

export async function GET() {
  try {
    const user = await requirePermission('parent:portal');

    const parentProfile = await prisma.parentProfile.upsert({
      where: { userId: user.id },
      create: { userId: user.id },
      update: {},
    });

    const links = await prisma.parentStudent.findMany({
      where: { parentId: parentProfile.id },
      include: {
        student: {
          include: {
            board: { select: { name: true, shortName: true } },
            class: { select: { name: true, number: true } },
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
                enrolments: {
                  include: {
                    course: { select: { id: true, title: true, slug: true, level: true } },
                  },
                },
                testAttempts: {
                  where: { status: { in: ['SUBMITTED', 'GRADED'] } },
                  include: { test: { select: { title: true, testType: true } } },
                  orderBy: { submittedAt: 'desc' },
                  take: 15,
                },
                assignments: {
                  include: { assignment: { select: { title: true, totalMarks: true, dueDate: true } } },
                  orderBy: { submittedAt: 'desc' },
                  take: 15,
                },
                diagnosticReports: {
                  orderBy: { createdAt: 'desc' },
                  take: 5,
                },
              },
            },
            attendances: {
              orderBy: { date: 'desc' },
              take: 30,
            },
            batchStudents: {
              include: {
                batch: {
                  include: {
                    timetable: { orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }] },
                    teacher: { include: { user: { select: { id: true, firstName: true, lastName: true } } } },
                  },
                },
              },
            },
            feeInvoices: {
              orderBy: { createdAt: 'desc' },
            },
          },
        },
      },
    });

    return NextResponse.json({ children: links });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to load children' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requirePermission('parent:portal');
    const body = await request.json();
    const parsed = linkChildSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Valid student email is required' }, { status: 400 });
    }

    const parentProfile = await prisma.parentProfile.upsert({
      where: { userId: user.id },
      create: { userId: user.id },
      update: {},
    });

    const studentUser = await prisma.user.findUnique({
      where: { email: parsed.data.studentEmail },
      include: { studentProfile: true },
    });

    if (!studentUser || studentUser.role !== 'STUDENT') {
      return NextResponse.json({ error: 'No active student account found for that email.' }, { status: 404 });
    }

    const studentProfile =
      studentUser.studentProfile ??
      (await prisma.studentProfile.create({ data: { userId: studentUser.id } }));

    const link = await prisma.parentStudent.upsert({
      where: {
        parentId_studentId: { parentId: parentProfile.id, studentId: studentProfile.id },
      },
      create: {
        parentId: parentProfile.id,
        studentId: studentProfile.id,
        verified: true,
      },
      update: { verified: true },
    });

    await createNotification({
      userId: studentUser.id,
      title: 'Parent Account Linked',
      message: `${user.firstName} ${user.lastName} (${user.email}) linked as your parent/guardian.`,
      type: 'INFO',
      category: 'SYSTEM',
      link: '/student/profile',
    });

    return NextResponse.json({ link }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to link child' }, { status: 500 });
  }
}
