import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import prisma from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const patchSchema = z.object({
  status: z.enum(['ACTIVE', 'SUSPENDED', 'DEACTIVATED', 'PENDING_VERIFICATION']).optional(),
  role: z
    .enum([
      'STUDENT',
      'PARENT',
      'TEACHER',
      'MENTOR',
      'ADMISSION_COUNSELLOR',
      'CONTENT_EDITOR',
      'ACADEMIC_ADMIN',
      'FINANCE_ADMIN',
      'SUPER_ADMIN',
    ])
    .optional(),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAuth(['ACADEMIC_ADMIN', 'SUPER_ADMIN']);
    const { id } = await params;

    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    if (parsed.data.role && admin.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Only a Super Admin can change user roles' }, { status: 403 });
    }

    const target = await prisma.user.findUnique({
      where: { id },
      select: { role: true },
    });
    if (!target) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (target.role === 'SUPER_ADMIN' && admin.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Cannot modify a Super Admin account' }, { status: 403 });
    }

    const updated = await prisma.user.update({
      where: { id },
      data: parsed.data,
      select: { id: true, email: true, role: true, status: true },
    });

    await prisma.auditLog
      .create({
        data: {
          userId: admin.id,
          action: 'UPDATE_USER',
          entity: 'User',
          entityId: id,
          metadata: parsed.data,
        },
      })
      .catch(() => {});

    return NextResponse.json(updated);
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}
