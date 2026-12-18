import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { apiError } from '@/lib/apiAuth';
import { buildAuditWhere } from '@/lib/auditQuery';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requirePermission('audit:read');
    const params = new URL(request.url).searchParams;
    const page = Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1);
    const limit = Math.min(200, Math.max(1, parseInt(params.get('limit') ?? '50', 10) || 50));
    const where = buildAuditWhere(params);
    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit,
        include: { user: { select: { firstName: true, lastName: true, email: true } } },
      }),
      prisma.auditLog.count({ where }),
    ]);
    return NextResponse.json({ logs, pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) } });
  } catch (error) {
    return apiError(error, 'Failed to load audit logs');
  }
}
