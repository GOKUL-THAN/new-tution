import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import prisma from '@/lib/db';
import {
  isManagedTestimonialImage,
  TESTIMONIAL_ADMIN_ROLES,
  testimonialUpdateSchema,
} from '@/lib/testimonials';
import { removeTestimonialImage } from '@/lib/testimonialImages';

export const dynamic = 'force-dynamic';

interface RouteContext {
  params: { id: string };
}

function authErrorResponse(error: unknown) {
  if (error instanceof Error && (error.message === 'UNAUTHORIZED' || error.message === 'FORBIDDEN')) {
    return NextResponse.json(
      { error: error.message },
      { status: error.message === 'UNAUTHORIZED' ? 401 : 403 },
    );
  }
  return null;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const admin = await requireAuth([...TESTIMONIAL_ADMIN_ROLES]);
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
    }
    const parsed = testimonialUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const current = await prisma.testimonial.findUnique({ where: { id: params.id } });
    if (!current) return NextResponse.json({ error: 'Testimonial not found.' }, { status: 404 });

    const nextStatus = parsed.data.status ?? current.status;
    const nextVerified = parsed.data.isVerified ?? current.isVerified;
    const nextConsent = parsed.data.hasConsent ?? current.hasConsent;
    const nextPublished = parsed.data.isPublished ?? current.isPublished;

    if (nextPublished && (nextStatus !== 'APPROVED' || !nextVerified || !nextConsent)) {
      return NextResponse.json(
        { error: 'A testimonial must be approved, verified, and consented to before publishing.' },
        { status: 400 },
      );
    }

    const publish = nextStatus === 'REJECTED' || !nextVerified || !nextConsent ? false : nextPublished;
    const data = {
      ...parsed.data,
      isPublished: publish,
      approvedAt: nextStatus === 'APPROVED' ? current.approvedAt ?? new Date() : null,
      approvedById: nextStatus === 'APPROVED' ? admin.id : null,
    };

    const testimonial = await prisma.testimonial.update({
      where: { id: params.id },
      data,
    });

    await prisma.auditLog.create({
      data: {
        userId: admin.id,
        action: 'UPDATE_TESTIMONIAL',
        entity: 'Testimonial',
        entityId: testimonial.id,
        metadata: parsed.data,
      },
    });

    if (
      parsed.data.studentImageUrl !== undefined &&
      current.studentImageUrl !== parsed.data.studentImageUrl &&
      isManagedTestimonialImage(current.studentImageUrl)
    ) {
      await removeTestimonialImage(current.studentImageUrl);
    }

    return NextResponse.json(testimonial);
  } catch (error) {
    const response = authErrorResponse(error);
    if (response) return response;

    console.error('Admin testimonial update error:', error);
    return NextResponse.json({ error: 'Unable to update testimonial.' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const admin = await requireAuth([...TESTIMONIAL_ADMIN_ROLES]);
    const testimonial = await prisma.testimonial.findUnique({ where: { id: params.id } });
    if (!testimonial) return NextResponse.json({ error: 'Testimonial not found.' }, { status: 404 });

    await prisma.testimonial.delete({ where: { id: params.id } });
    await prisma.auditLog.create({
      data: {
        userId: admin.id,
        action: 'DELETE_TESTIMONIAL',
        entity: 'Testimonial',
        entityId: params.id,
        metadata: { studentName: testimonial.studentName },
      },
    });

    if (isManagedTestimonialImage(testimonial.studentImageUrl)) {
      await removeTestimonialImage(testimonial.studentImageUrl);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const response = authErrorResponse(error);
    if (response) return response;

    console.error('Admin testimonial delete error:', error);
    return NextResponse.json({ error: 'Unable to delete testimonial.' }, { status: 500 });
  }
}
