import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { apiError } from '@/lib/apiAuth';
import { recordAudit } from '@/lib/audit';
import { buildAuditWhere } from '@/lib/auditQuery';

export const dynamic = 'force-dynamic';

const MAX_ROWS = 20000;

/** Neutralise spreadsheet formula injection and quote the value. */
function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  try {
    const admin = await requirePermission('audit:read');
    const params = new URL(request.url).searchParams;
    const where = buildAuditWhere(params);
    const logs = await prisma.auditLog.findMany({
      where, orderBy: { createdAt: 'desc' }, take: MAX_ROWS,
      include: { user: { select: { firstName: true, lastName: true, email: true } } },
    });

    const header = ['Timestamp (UTC)', 'User ID', 'User', 'Email', 'Role', 'Action', 'Status', 'Entity', 'Entity ID', 'Previous value', 'New value', 'IP address', 'Device / browser', 'Details'];
    const lines = [header.map(csvCell).join(',')];
    for (const l of logs) {
      lines.push([
        l.createdAt.toISOString(), l.userId, l.user ? `${l.user.firstName} ${l.user.lastName}` : 'System', l.user?.email,
        l.userRole, l.action, l.status, l.entity, l.entityId, l.previousValue, l.newValue, l.ipAddress, l.userAgent, l.metadata,
      ].map(csvCell).join(','));
    }

    await recordAudit({ request, userId: admin.id, userRole: admin.role, action: 'EXPORT_AUDIT_LOGS', entity: 'AuditLog', metadata: { rows: logs.length, filters: Object.fromEntries(params) } });

    return new NextResponse(lines.join('\r\n'), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="audit-logs-${new Date().toISOString().slice(0, 10)}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    return apiError(error, 'Failed to export audit logs');
  }
}
