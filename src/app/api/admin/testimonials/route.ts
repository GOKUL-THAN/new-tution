import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import prisma from '@/lib/db';
import {
  LEGACY_TESTIMONIAL_CATEGORIES,
  TESTIMONIAL_ADMIN_ROLES,
  testimonialCreateSchema,
} from '@/lib/testimonials';

export const dynamic = 'force-dynamic';

function authErrorResponse(error: unknown) {
  if (error instanceof Error && (error.message === 'UNAUTHORIZED' || error.message === 'FORBIDDEN')) {
    return NextResponse.json(
      { error: error.message },
      { status: error.message === 'UNAUTHORIZED' ? 401 : 403 },
    );
  }
  return null;
}

export async function GET() {
  try {
    await requireAuth([...TESTIMONIAL_ADMIN_ROLES]);
    const testimonials = await prisma.testimonial.findMany({
      where: { NOT: { categories: { hasSome: [...LEGACY_TESTIMONIAL_CATEGORIES] } } },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
    return NextResponse.json(testimonials);
  } catch (error) {
    const response = authErrorResponse(error);
    if (response) return response;

    console.error('Admin testimonials list error:', error);
    return NextResponse.json({ error: 'Unable to load testimonials.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAuth([...TESTIMONIAL_ADMIN_ROLES]);
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
    }
    const parsed = testimonialCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const testimonial = await prisma.testimonial.create({
      data: {
        ...parsed.data,
        status: 'PENDING',
        isVerified: false,
        isPublished: false,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: admin.id,
        action: 'CREATE_TESTIMONIAL',
        entity: 'Testimonial',
        entityId: testimonial.id,
        metadata: { studentName: testimonial.studentName },
      },
    });

    return NextResponse.json(testimonial, { status: 201 });
  } catch (error) {
    const response = authErrorResponse(error);
    if (response) return response;

    console.error('Admin testimonial create error:', error);
    return NextResponse.json({ error: 'Unable to create testimonial.' }, { status: 500 });
  }
}
