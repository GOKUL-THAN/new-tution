import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { apiError, readJson } from '@/lib/apiAuth';
import { recordAudit } from '@/lib/audit';
import { TEACHER_PROFILE_FIELDS } from '@/lib/changeRequests';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requirePermission('approvals:review');
    const status = new URL(request.url).searchParams.get('status') || 'PENDING';
    const requests = await prisma.changeRequest.findMany({ where: { status }, orderBy: { createdAt: 'desc' }, take: 100 });
    const users = await prisma.user.findMany({ where: { id: { in: requests.map((r) => r.requesterId) } }, select: { id: true, firstName: true, lastName: true, email: true } });
    return NextResponse.json({ requests: requests.map((r) => ({ ...r, requester: users.find((u) => u.id === r.requesterId) ?? null })) });
  } catch (error) {
    return apiError(error, 'Failed to load requests');
  }
}

const reviewSchema = z.object({ id: z.string().min(1), decision: z.enum(['APPROVED', 'REJECTED']), note: z.string().trim().max(500).optional() });

export async function PATCH(request: NextRequest) {
  try {
    const admin = await requirePermission('approvals:review');
    const parsed = reviewSchema.safeParse(await readJson(request));
    if (!parsed.success) return NextResponse.json({ error: 'Validation failed' }, { status: 400 });
    const { id, decision, note } = parsed.data;

    const cr = await prisma.changeRequest.findUnique({ where: { id } });
    if (!cr) return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    if (cr.status !== 'PENDING') return NextResponse.json({ error: 'This request has already been reviewed.' }, { status: 409 });

    let previous: unknown;
    if (decision === 'APPROVED' && cr.entity === 'TeacherProfile') {
      const payload = (cr.payload ?? {}) as Record<string, unknown>;
      const patch: Record<string, unknown> = {};
      for (const key of TEACHER_PROFILE_FIELDS) if (payload[key] !== undefined) patch[key] = payload[key];
      const current = await prisma.teacherProfile.findUnique({ where: { userId: cr.requesterId } });
      if (!current) return NextResponse.json({ error: 'Teacher profile not found' }, { status: 404 });
      previous = Object.fromEntries(Object.keys(patch).map((k) => [k, (current as Record<string, unknown>)[k]]));
      await prisma.teacherProfile.update({ where: { userId: cr.requesterId }, data: patch });
    }

    await prisma.changeRequest.update({ where: { id }, data: { status: decision, reviewedById: admin.id, reviewedAt: new Date(), reviewNote: note ?? null } });
    await prisma.notification.create({
      data: { userId: cr.requesterId, title: `Update ${decision === 'APPROVED' ? 'approved' : 'rejected'}`, message: `${cr.summary}${note ? ` — ${note}` : ''}`, type: decision === 'APPROVED' ? 'SUCCESS' : 'WARNING', link: '/teacher/profile' },
    });
    await recordAudit({
      request, userId: admin.id, userRole: admin.role, action: decision === 'APPROVED' ? 'APPROVE_CHANGE_REQUEST' : 'REJECT_CHANGE_REQUEST',
      entity: 'ChangeRequest', entityId: id, previous, next: decision === 'APPROVED' ? cr.payload : undefined, metadata: { requesterId: cr.requesterId, note },
    });
    return NextResponse.json({ message: decision === 'APPROVED' ? 'Approved and applied' : 'Rejected' });
  } catch (error) {
    return apiError(error, 'Failed to review request');
  }
}
