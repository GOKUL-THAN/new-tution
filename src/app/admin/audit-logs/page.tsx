import Link from 'next/link';
import { Download, Shield } from 'lucide-react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { hasPermission } from '@/lib/rbac';
import prisma from '@/lib/db';
import { buildAuditWhere } from '@/lib/auditQuery';
import EmptyState from '@/components/ui/EmptyState';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Audit Logs — Admin', robots: { index: false } };

const PAGE_SIZE = 50;
const STATUS_STYLE: Record<string, string> = { SUCCESS: 'bg-emerald-100 text-emerald-700', FAILURE: 'bg-red-100 text-red-700', DENIED: 'bg-amber-100 text-amber-800' };
const FILTER_KEYS = ['q', 'action', 'entity', 'status', 'role', 'from', 'to', 'userId'] as const;

export default async function AdminAuditLogsPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const user = await getCurrentUser();
  if (!user) return null;
  if (!hasPermission(user.role, 'audit:read')) redirect('/');

  const params = new URLSearchParams();
  for (const k of FILTER_KEYS) if (searchParams[k]) params.set(k, searchParams[k] as string);
  const page = Math.max(1, parseInt(searchParams.page ?? '1', 10) || 1);
  const where = buildAuditWhere(params);

  let logs: Awaited<ReturnType<typeof load>>['logs'] = [];
  let total = 0;
  let entities: string[] = [];
  async function load() {
    const [rows, count, ents] = await Promise.all([
      prisma.auditLog.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, include: { user: { select: { firstName: true, lastName: true, email: true } } } }),
      prisma.auditLog.count({ where }),
      prisma.auditLog.findMany({ distinct: ['entity'], select: { entity: true }, orderBy: { entity: 'asc' }, take: 60 }),
    ]);
    return { logs: rows, total: count, entities: ents.map((e) => e.entity) };
  }
  try { ({ logs, total, entities } = await load()); } catch { /* DB unavailable */ }

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pageHref = (n: number) => { const p = new URLSearchParams(params); p.set('page', String(n)); return `/audit-logs?${p.toString()}`; };
  const exportHref = `/api/admin/audit-logs/export?${params.toString()}`;

  return (
    <div className="max-w-7xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1>Audit Logs</h1>
          <p className="admin-subtitle">{total.toLocaleString('en-IN')} matching entries. Records are append-only and cannot be edited or deleted by anyone.</p>
        </div>
        <a href={exportHref} className="btn-secondary"><Download className="h-4 w-4" aria-hidden="true" />Export CSV</a>
      </div>

      <form action="/audit-logs" className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input name="q" defaultValue={searchParams.q} placeholder="Search user, action, IP, ID…" className="input-field lg:col-span-2" />
        <input name="action" defaultValue={searchParams.action} placeholder="Action (e.g. LOGIN_FAILED)" className="input-field" />
        <select name="entity" defaultValue={searchParams.entity ?? ''} className="input-field"><option value="">All entities</option>{entities.map((e) => <option key={e}>{e}</option>)}</select>
        <select name="status" defaultValue={searchParams.status ?? ''} className="input-field"><option value="">Any status</option><option>SUCCESS</option><option>FAILURE</option><option>DENIED</option></select>
        <select name="role" defaultValue={searchParams.role ?? ''} className="input-field"><option value="">Any role</option>{['STUDENT', 'TEACHER', 'MENTOR', 'PARENT', 'ACADEMIC_ADMIN', 'FINANCE_ADMIN', 'CONTENT_EDITOR', 'ADMISSION_COUNSELLOR', 'SUPER_ADMIN'].map((r) => <option key={r} value={r}>{r.replace(/_/g, ' ')}</option>)}</select>
        <input type="date" name="from" defaultValue={searchParams.from} aria-label="From date" className="input-field" />
        <input type="date" name="to" defaultValue={searchParams.to} aria-label="To date" className="input-field" />
        <div className="flex gap-2 lg:col-span-4"><button className="btn-primary">Apply filters</button><Link href="/audit-logs" className="btn-secondary">Reset</Link></div>
      </form>

      {logs.length === 0 ? (
        <EmptyState icon={Shield} title="No matching entries" description="Try widening the filters or date range." />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr>{['Time', 'User', 'Action', 'Entity', 'Status', 'IP / device', 'Change'].map((h) => <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {logs.map((l) => (
                  <tr key={l.id} className="align-top">
                    <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{l.createdAt.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Kolkata' })}</td>
                    <td className="px-4 py-3">{l.user ? <><p className="text-xs font-medium text-slate-900">{l.user.firstName} {l.user.lastName}</p><p className="text-xs text-slate-400">{l.user.email}</p></> : <span className="text-xs text-slate-400">{l.userId ? 'Deleted user' : 'Anonymous / system'}</span>}{l.userRole && <p className="text-[10px] font-bold uppercase text-slate-400">{l.userRole.replace(/_/g, ' ')}</p>}</td>
                    <td className="px-4 py-3"><span className="font-mono text-xs rounded bg-slate-100 px-2 py-0.5 text-slate-700">{l.action}</span></td>
                    <td className="px-4 py-3 text-xs text-slate-600">{l.entity}<p className="max-w-[140px] truncate font-mono text-slate-400">{l.entityId ?? ''}</p></td>
                    <td className="px-4 py-3"><span className={`admin-badge ${STATUS_STYLE[l.status] ?? 'bg-slate-100 text-slate-700'}`}>{l.status}</span></td>
                    <td className="px-4 py-3 text-xs text-slate-500">{l.ipAddress ?? '—'}<p className="max-w-[200px] truncate text-slate-400" title={l.userAgent ?? ''}>{l.userAgent ?? ''}</p></td>
                    <td className="px-4 py-3 text-xs">
                      {(l.previousValue || l.newValue || l.metadata) ? (
                        <details><summary className="cursor-pointer font-semibold text-blue-700">View</summary>
                          <pre className="mt-1 max-w-[320px] overflow-auto whitespace-pre-wrap rounded bg-slate-50 p-2 text-[11px] text-slate-700">{JSON.stringify({ previous: l.previousValue ?? undefined, updated: l.newValue ?? undefined, details: l.metadata ?? undefined }, null, 2)}</pre>
                        </details>
                      ) : <span className="text-slate-300">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
            <span>Page {page} of {pages}. Passwords, tokens and secrets are never logged.</span>
            <span className="flex gap-2">
              {page > 1 && <Link className="admin-chip" href={pageHref(page - 1)}>Previous</Link>}
              {page < pages && <Link className="admin-chip" href={pageHref(page + 1)}>Next</Link>}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
