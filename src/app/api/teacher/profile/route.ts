import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { z } from 'zod';
import { notifyAdmins, recordAudit } from '@/lib/audit';

export const dynamic = 'force-dynamic';

const profileSchema = z.object({
  firstName: z.string().trim().min(1).max(100).optional(),
  lastName: z.string().trim().min(1).max(100).optional(),
  phone: z.string().trim().max(20).optional().nullable(),
  bio: z.string().max(1500).optional().nullable(),
  qualification: z.string().max(300).optional().nullable(),
  experience: z.string().max(300).optional().nullable(),
  specializations: z.array(z.string()).optional(),
  subjects: z.array(z.string()).optional(),
});

export async function GET() {
  try {
    const user = await requirePermission('teacher:portal');

    const teacher = await prisma.teacherProfile.upsert({
      where: { userId: user.id },
      create: { userId: user.id },
      update: {},
      include: {
        user: {
          select: { id: true, firstName: true, lastName: true, email: true, phone: true, bio: true, avatarUrl: true },
        },
        courses: { select: { id: true, title: true, slug: true, status: true } },
        batches: { select: { id: true, name: true, code: true, mode: true, scheduleText: true } },
      },
    });

    return NextResponse.json({ teacher });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to load teacher profile' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const user = await requirePermission('teacher:portal');
    const body = await request.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed' }, { status: 400 });
    }

    const d = parsed.data;
    const teacher = await prisma.$transaction(async (tx) => {
      if (d.firstName || d.lastName || d.phone !== undefined || d.bio !== undefined) {
        await tx.user.update({
          where: { id: user.id },
          data: {
            ...(d.firstName ? { firstName: d.firstName } : {}),
            ...(d.lastName ? { lastName: d.lastName } : {}),
            ...(d.phone !== undefined ? { phone: d.phone } : {}),
            ...(d.bio !== undefined ? { bio: d.bio } : {}),
          },
        });
      }

      return tx.teacherProfile.upsert({
        where: { userId: user.id },
        create: {
          userId: user.id,
          qualification: d.qualification ?? null,
          experience: d.experience ?? null,
          specializations: d.specializations ?? [],
          subjects: d.subjects ?? [],
        },
        update: {
          ...(d.qualification !== undefined ? { qualification: d.qualification } : {}),
          ...(d.experience !== undefined ? { experience: d.experience } : {}),
          ...(d.specializations !== undefined ? { specializations: d.specializations } : {}),
          ...(d.subjects !== undefined ? { subjects: d.subjects } : {}),
        },
        include: {
          user: { select: { firstName: true, lastName: true, email: true, phone: true, bio: true } },
        },
      });
    });

    const before: Record<string, unknown> = {};
    const after: Record<string, unknown> = {};
    for (const key of ['firstName', 'lastName', 'phone', 'bio'] as const) {
      if (d[key] !== undefined && d[key] !== user[key]) { before[key] = user[key]; after[key] = d[key]; }
    }
    await recordAudit({
      request, userId: user.id, userRole: user.role, action: 'UPDATE_OWN_PROFILE', entity: 'User', entityId: user.id,
      previous: before, next: { ...after, ...(d.qualification !== undefined ? { qualification: d.qualification } : {}), ...(d.subjects !== undefined ? { subjects: d.subjects } : {}) },
      metadata: { fields: Object.keys(d) },
    });
    await notifyAdmins({
      title: 'Teacher profile updated',
      message: `${user.firstName} ${user.lastName} (${user.email}) updated their profile.`,
      type: 'INFO', link: `/users/${user.id}`, includeAcademic: true,
    });

    return NextResponse.json({ teacher });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to update teacher profile' }, { status: 500 });
  }
}
