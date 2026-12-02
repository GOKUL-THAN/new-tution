import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const sessionSchema = z.object({
  title: z.string().trim().min(3).max(200),
  courseId: z.string().optional().nullable(),
  meetingUrl: z.string().url().optional().or(z.literal('')),
  provider: z.string().max(50).default('Google Meet'),
  startTime: z.string().min(1),
  endTime: z.string().min(1),
  recordingUrl: z.string().url().optional().or(z.literal('')),
});

export async function GET() {
  try {
    const user = await requirePermission('teacher:portal');
    const teacher = await prisma.teacherProfile.upsert({
      where: { userId: user.id },
      create: { userId: user.id },
      update: {},
    });

    const isAdmin = ['ACADEMIC_ADMIN', 'SUPER_ADMIN'].includes(user.role);
    const sessions = await prisma.liveSession.findMany({
      where: isAdmin ? {} : { instructorId: teacher.id },
      orderBy: { startTime: 'desc' },
      take: 50,
    });

    return NextResponse.json({ sessions });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to load live sessions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requirePermission('teacher:portal');
    const teacher = await prisma.teacherProfile.upsert({
      where: { userId: user.id },
      create: { userId: user.id },
      update: {},
    });

    const body = await request.json();
    const parsed = sessionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed' }, { status: 400 });
    }

    const session = await prisma.liveSession.create({
      data: {
        title: parsed.data.title,
        instructorId: teacher.id,
        courseId: parsed.data.courseId || null,
        meetingUrl: parsed.data.meetingUrl || null,
        provider: parsed.data.provider,
        startTime: new Date(parsed.data.startTime),
        endTime: new Date(parsed.data.endTime),
        recordingUrl: parsed.data.recordingUrl || null,
      },
    });

    return NextResponse.json({ session }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to schedule live session' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await requirePermission('teacher:portal');
    const body = (await request.json()) as { id?: string; status?: string; recordingUrl?: string };
    if (!body.id) return NextResponse.json({ error: 'Session ID required' }, { status: 400 });

    const session = await prisma.liveSession.update({
      where: { id: body.id },
      data: {
        ...(body.status ? { status: body.status } : {}),
        ...(body.recordingUrl !== undefined ? { recordingUrl: body.recordingUrl || null } : {}),
      },
    });

    return NextResponse.json({ session });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to update session' }, { status: 500 });
  }
}
