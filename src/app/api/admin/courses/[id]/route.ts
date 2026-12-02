import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const patchSchema = z.object({
  title: z.string().min(2).max(200).optional(),
  shortDescription: z.string().max(500).optional().nullable(),
  description: z.string().optional(),
  status: z.enum(['DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED']).optional(),
  level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'ALL_LEVELS']).optional(),
  price: z.number().int().min(0).optional(),
  discountPrice: z.number().int().min(0).optional().nullable(),
  duration: z.string().max(100).optional().nullable(),
  prerequisites: z.string().max(1000).optional().nullable(),
  eligibility: z.string().max(500).optional().nullable(),
  instructorId: z.string().optional().nullable(),
  subjectId: z.string().optional().nullable(),
  isFeatured: z.boolean().optional(),
  isFree: z.boolean().optional(),
});

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requirePermission('courses:read');
    const { id } = await params;

    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        subject: { select: { id: true, name: true } },
        instructor: { include: { user: { select: { firstName: true, lastName: true } } } },
        modules: {
          orderBy: { number: 'asc' },
          include: {
            lessons: {
              orderBy: { number: 'asc' },
              include: { resources: true },
            },
          },
        },
        _count: { select: { enrolments: true } },
      },
    });

    if (!course) return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    return NextResponse.json({ course });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to load course' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requirePermission('courses:write');
    const { id } = await params;

    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed' }, { status: 400 });
    }

    if (parsed.data.status === 'PUBLISHED') {
      await requirePermission('courses:publish');
    }

    const data: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.status === 'PUBLISHED') data.publishedAt = new Date();

    const course = await prisma.course.update({
      where: { id },
      data,
    });

    await prisma.auditLog
      .create({
        data: {
          userId: admin.id,
          action: 'UPDATE_COURSE',
          entity: 'Course',
          entityId: id,
          metadata: parsed.data,
        },
      })
      .catch(() => {});

    return NextResponse.json({ course });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to update course' }, { status: 500 });
  }
}
