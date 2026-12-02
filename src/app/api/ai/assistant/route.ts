import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { generateStudyGuidance } from '@/lib/ai';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const aiSchema = z.object({
  mode: z.enum(['DOUBT', 'STUDY_PLAN', 'FLASHCARDS', 'WEAKNESS_REVIEW']).default('DOUBT'),
  prompt: z.string().trim().min(3).max(1500),
  subject: z.string().trim().max(100).optional(),
  examCategory: z.string().trim().max(100).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Sign in required to use the AI Study Assistant.' }, { status: 401 });
    }

    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`ai:${user.id}:${ip}`, 15, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'AI study request limit reached. Please try again in a few minutes.' },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await request.json();
    const parsed = aiSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Please enter a valid study question.' }, { status: 400 });
    }

    const result = await generateStudyGuidance(parsed.data);
    return NextResponse.json(result);
  } catch (error) {
    console.error('AI assistant error:', error);
    return NextResponse.json({ error: 'Unable to generate guidance right now.' }, { status: 500 });
  }
}
