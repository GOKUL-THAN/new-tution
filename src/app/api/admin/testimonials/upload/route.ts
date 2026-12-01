import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { saveTestimonialImage } from '@/lib/testimonialImages';
import { TESTIMONIAL_ADMIN_ROLES } from '@/lib/testimonials';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    await requireAuth([...TESTIMONIAL_ADMIN_ROLES]);

    const contentLength = Number(request.headers.get('content-length') || 0);
    if (contentLength > 3 * 1024 * 1024) {
      return NextResponse.json({ error: 'Image upload must be 2 MB or smaller.' }, { status: 413 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Select an image file to upload.' }, { status: 400 });
    }

    const imageUrl = await saveTestimonialImage(file);
    return NextResponse.json({ imageUrl }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && (error.message === 'UNAUTHORIZED' || error.message === 'FORBIDDEN')) {
      return NextResponse.json(
        { error: error.message },
        { status: error.message === 'UNAUTHORIZED' ? 401 : 403 },
      );
    }
    if (error instanceof TypeError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    console.error('Testimonial image upload error:', error);
    return NextResponse.json({ error: 'Unable to upload testimonial image.' }, { status: 500 });
  }
}
