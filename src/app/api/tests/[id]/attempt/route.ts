import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';

// POST /api/tests/[id]/attempt — Start or resume an in-progress test attempt
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { id: testId } = await params;

    const test = await prisma.test.findUnique({
      where: { id: testId },
      include: {
        sections: {
          orderBy: { number: 'asc' },
          include: {
            questions: {
              orderBy: { number: 'asc' },
              include: {
                question: {
                  select: {
                    id: true,
                    text: true,
                    type: true,
                    difficulty: true,
                    marks: true,
                    negativeMarks: true,
                    diagramUrl: true,
                    hint: true,
                    options: {
                      select: { id: true, text: true, sortOrder: true },
                      orderBy: { sortOrder: 'asc' },
                    },
                  },
                },
              },
            },
          },
        },
        questions: {
          orderBy: { number: 'asc' },
          include: {
            question: {
              select: {
                id: true,
                text: true,
                type: true,
                difficulty: true,
                marks: true,
                negativeMarks: true,
                diagramUrl: true,
                hint: true,
                options: {
                  select: { id: true, text: true, sortOrder: true },
                  orderBy: { sortOrder: 'asc' },
                },
              },
            },
          },
        },
      },
    });

    if (!test) {
      return NextResponse.json({ error: 'Test not found' }, { status: 404 });
    }

    const isPrivileged = ['MENTOR', 'TEACHER', 'ACADEMIC_ADMIN', 'SUPER_ADMIN'].includes(user.role);
    if (!test.isPublished && !isPrivileged) {
      return NextResponse.json({ error: 'Test is not published' }, { status: 403 });
    }

    const now = new Date();
    if (!isPrivileged) {
      if (test.availableFrom && now < test.availableFrom) {
        return NextResponse.json({ error: 'Test is not yet open' }, { status: 403 });
      }
      if (test.availableUntil && now > test.availableUntil) {
        return NextResponse.json({ error: 'Test submission window has closed' }, { status: 403 });
      }
    }

    // Resume existing IN_PROGRESS attempt if present
    const inProgress = await prisma.testAttempt.findFirst({
      where: { testId, userId: user.id, status: 'IN_PROGRESS' },
      include: { responses: true },
      orderBy: { createdAt: 'desc' },
    });

    if (inProgress) {
      return NextResponse.json({
        attempt: inProgress,
        resumed: true,
        test,
      });
    }

    const attemptCount = await prisma.testAttempt.count({
      where: { testId, userId: user.id },
    });

    if (!isPrivileged && attemptCount >= test.maxAttempts) {
      return NextResponse.json(
        { error: `Maximum attempts (${test.maxAttempts}) reached for this test.` },
        { status: 403 }
      );
    }

    const computedTotalMarks =
      test.totalMarks > 0
        ? test.totalMarks
        : test.questions.reduce((acc, tq) => acc + (tq.marks ?? tq.question.marks), 0);

    const attempt = await prisma.testAttempt.create({
      data: {
        testId,
        userId: user.id,
        totalMarks: computedTotalMarks,
        status: 'IN_PROGRESS',
      },
      include: { responses: true },
    });

    return NextResponse.json({ attempt, resumed: false, test }, { status: 201 });
  } catch (error) {
    console.error('Start test attempt error:', error);
    return NextResponse.json({ error: 'Failed to start test attempt' }, { status: 500 });
  }
}
