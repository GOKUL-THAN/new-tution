import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import prisma from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const registerSchema = z.object({
  activityId: z.string().min(1),
  studentName: z.string().trim().min(2).max(150),
  email: z.string().trim().email().toLowerCase(),
  phone: z.string().trim().min(10).max(20),
  grade: z.string().trim().max(50).optional(),
  notes: z.string().max(500).optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;

    const activities = await prisma.activity.findMany({
      where: {
        isPublished: true,
        ...(category && category !== 'ALL' ? { category } : {}),
      },
      include: {
        _count: { select: { registrations: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ activities });
  } catch {
    return NextResponse.json({ error: 'Failed to load activities' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const activity = await prisma.activity.findUnique({
      where: { id: parsed.data.activityId },
      include: { _count: { select: { registrations: true } } },
    });

    if (!activity || !activity.isPublished || !activity.registrationOpen) {
      return NextResponse.json({ error: 'Activity registration is not open' }, { status: 400 });
    }

    if (activity.capacity && activity._count.registrations >= activity.capacity) {
      return NextResponse.json({ error: 'Activity capacity is full' }, { status: 409 });
    }

    const registration = await prisma.activityRegistration.create({
      data: {
        activityId: activity.id,
        userId: user?.id ?? null,
        studentName: parsed.data.studentName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        grade: parsed.data.grade || null,
        notes: parsed.data.notes || null,
      },
    });

    return NextResponse.json({ registration }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to register for activity' }, { status: 500 });
  }
}
