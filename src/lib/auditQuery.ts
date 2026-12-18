import type { Prisma } from '@prisma/client';

/** Shared by the list and the export so both always apply identical filters. */
export function buildAuditWhere(params: URLSearchParams): Prisma.AuditLogWhereInput {
  const where: Prisma.AuditLogWhereInput = {};
  const and: Prisma.AuditLogWhereInput[] = [];
  const q = params.get('q')?.trim();
  if (q) {
    and.push({
      OR: [
        { action: { contains: q, mode: 'insensitive' } },
        { entity: { contains: q, mode: 'insensitive' } },
        { entityId: { contains: q } },
        { ipAddress: { contains: q } },
        { user: { is: { email: { contains: q, mode: 'insensitive' } } } },
        { user: { is: { firstName: { contains: q, mode: 'insensitive' } } } },
        { user: { is: { lastName: { contains: q, mode: 'insensitive' } } } },
      ],
    });
  }
  const action = params.get('action')?.trim();
  if (action) and.push({ action: { contains: action, mode: 'insensitive' } });
  const entity = params.get('entity')?.trim();
  if (entity) and.push({ entity });
  const status = params.get('status')?.trim();
  if (status) and.push({ status });
  const role = params.get('role')?.trim();
  if (role) and.push({ userRole: role });
  const userId = params.get('userId')?.trim();
  if (userId) and.push({ OR: [{ userId }, { entity: 'User', entityId: userId }] });
  const from = params.get('from');
  const to = params.get('to');
  const range: Prisma.DateTimeFilter = {};
  if (from && !Number.isNaN(Date.parse(from))) range.gte = new Date(from);
  if (to && !Number.isNaN(Date.parse(to))) range.lte = new Date(new Date(to).getTime() + 24 * 60 * 60 * 1000 - 1);
  if (range.gte || range.lte) and.push({ createdAt: range });
  if (and.length) where.AND = and;
  return where;
}

