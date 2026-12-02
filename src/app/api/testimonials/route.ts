import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { TESTIMONIAL_CATEGORIES } from '@/data/testimonials';
import { LEGACY_TESTIMONIAL_CATEGORIES } from '@/lib/testimonials';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: {
        status: 'APPROVED',
        isVerified: true,
        hasConsent: true,
        isPublished: true,
        categories: { hasSome: [...TESTIMONIAL_CATEGORIES] },
        NOT: { categories: { hasSome: [...LEGACY_TESTIMONIAL_CATEGORIES] } },
      },
      select: {
        id: true,
        studentName: true,
        studentImageUrl: true,
        location: true,
        content: true,
        rating: true,
        achievement: true,
        aspiration: true,
        categories: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    return NextResponse.json(testimonials, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('Public testimonials API error:', error);
    return NextResponse.json(
      { error: 'Student stories are temporarily unavailable.' },
      { status: 503 },
    );
  }
}
