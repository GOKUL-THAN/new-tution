import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { apiError, readJson } from '@/lib/apiAuth';
import { recordAudit } from '@/lib/audit';
import { ADMIN_PANEL_ROLES } from '@/lib/rbac';

export const dynamic = 'force-dynamic';

const schema = z.object({
  action: z.enum(['unlock', 'revoke_sessions', 'reset_mfa']),
  sessionId: z.string().optional(),
});

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requirePermission('users:write');
    const { id } = await params;
    const parsed = schema.safeParse(await readJson(request));
    if (!parsed.success) return NextResponse.json({ error: 'Validation failed' }, { status: 400 });

    const target = await prisma.user.findUnique({ where: { id }, select: { id: true, email: true, role: true } });
    if (!target) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    if (admin.role !== 'SUPER_ADMIN' && ADMIN_PANEL_ROLES.includes(target.role)) {
      return NextResponse.json({ error: 'Only a Super Admin can manage admin accounts' }, { status: 403 });
    }

    const { action, sessionId } = parsed.data;
    if (action === 'unlock') {
      await prisma.user.update({ where: { id }, data: { lockedUntil: null, failedLoginCount: 0 } });
    } else if (action === 'revoke_sessions') {
      await prisma.session.deleteMany({ where: { userId: id, ...(sessionId ? { id: sessionId } : {}) } });
    } else {
      if (admin.role !== 'SUPER_ADMIN') return NextResponse.json({ error: 'Only a Super Admin can reset MFA' }, { status: 403 });
      await prisma.user.update({ where: { id }, data: { mfaEnabled: false, mfaSecret: null, mfaBackupCodes: [] } });
      await prisma.session.deleteMany({ where: { userId: id } });
    }

    await recordAudit({
      request, userId: admin.id, userRole: admin.role, entity: 'User', entityId: id,
      action: { unlock: 'UNLOCK_ACCOUNT', revoke_sessions: 'REVOKE_SESSIONS', reset_mfa: 'RESET_MFA' }[action],
      metadata: { target: target.email, ...(sessionId ? { sessionId } : {}) },
    });
    return NextResponse.json({ message: 'Done' });
  } catch (error) {
    return apiError(error, 'Action failed');
  }
}
