import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { hasPermission } from '@/lib/rbac';
import { getStudentMonitoring, getTeacherMonitoring, type Flag } from '@/lib/adminAnalytics';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Portal Monitoring — Admin', robots: { index: false, follow: false } };

const FLAG_STYLE: Record<Flag, string> = {
  LOCKED: 'bg-red-100 text-red-700',
  FAILED_LOGINS: 'bg-red-100 text-red-700',
  SUSPENDED: 'bg-amber-100 text-amber-800',
  MANY_DEVICES: 'bg-amber-100 text-amber-800',
  INACTIVE: 'bg-slate-200 text-slate-700',
  NEVER_LOGGED_IN: 'bg-slate-200 text-slate-700',
};
const FLAG_LABEL: Record<Flag, string> = {
  LOCKED: 'Locked', FAILED_LOGINS: 'Failed logins', SUSPENDED: 'Suspended', MANY_DEVICES: 'Many devices', INACTIVE: 'Inactive 30d', NEVER_LOGGED_IN: 'Never signed in',
};

const when = (d: Date | null) => (d ? d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit', timeZone: 'Asia/Kolkata' }) : 'Never');

function Flags({ flags }: { flags: Flag[] }) {
  if (!flags.length) return <span className="text-xs text-slate-400">—</span>;
  return <div className="flex flex-wrap gap-1">{flags.map((f) => <span key={f} className={`admin-badge ${FLAG_STYLE[f]}`}>{FLAG_LABEL[f]}</span>)}</div>;
}

export default async function MonitoringPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const user = await getCurrentUser();
  if (!user) return null;
  if (!hasPermission(user.role, 'monitoring:read')) redirect('/');

  const portal = searchParams.portal === 'teacher' ? 'teacher' : 'student';
  const query = {
    q: searchParams.q?.trim() || undefined,
    status: searchParams.status || undefined,
    filter: searchParams.filter || undefined,
    page: parseInt(searchParams.page ?? '1', 10) || 1,
  };
  const qs = (extra: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { portal, q: query.q, status: query.status, filter: query.filter, ...extra };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    return `/monitoring?${p.toString()}`;
  };

  const data = portal === 'teacher' ? await getTeacherMonitoring(query) : await getStudentMonitoring(query);

  return (
    <div className="max-w-7xl space-y-6">
      <div>
        <h1>Portal Monitoring</h1>
        <p className="admin-subtitle">Activity, performance and account health for every {portal} — open any row to inspect that user&apos;s dashboard data and controls.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link href="/monitoring?portal=student" className={`admin-chip ${portal === 'student' ? 'admin-chip-active' : ''}`}>Student portal</Link>
        <Link href="/monitoring?portal=teacher" className={`admin-chip ${portal === 'teacher' ? 'admin-chip-active' : ''}`}>Teacher portal</Link>
        <span className="mx-2 h-5 w-px bg-slate-300" />
        {[['', 'All'], ['inactive', 'Inactive 30d'], ['locked', 'Locked']].map(([value, label]) => (
          <Link key={value} href={qs({ filter: value || undefined, page: undefined })} className={`admin-chip ${(query.filter ?? '') === value ? 'admin-chip-active' : ''}`}>{label}</Link>
        ))}
        <form className="ml-auto flex gap-2" action="/monitoring">
          <input type="hidden" name="portal" value={portal} />
          {query.filter && <input type="hidden" name="filter" value={query.filter} />}
          <input name="q" defaultValue={query.q} placeholder="Search name or email" className="input-field w-56" />
          <button className="btn-primary">Search</button>
        </form>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          {portal === 'student' ? (
            <table className="w-full text-sm">
              <thead><tr>{['Student', 'Class', 'Attendance 30d', 'Assignments', 'Exams', 'Last sign-in', 'Status', 'Alerts'].map((h) => <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {(data.rows as Awaited<ReturnType<typeof getStudentMonitoring>>['rows']).map((s) => (
                  <tr key={s.id}>
                    <td className="px-4 py-3"><Link href={`/users/${s.id}`} className="font-semibold text-blue-700">{s.name}</Link><p className="text-xs text-slate-400">{s.email}</p></td>
                    <td className="px-4 py-3 text-slate-600">{s.className ?? '—'}<p className="text-xs text-slate-400">{s.board ?? ''}</p></td>
                    <td className="px-4 py-3">{s.attendanceRate === null ? <span className="text-slate-400">No records</span> : <b className={s.attendanceRate < 75 ? 'text-red-600' : 'text-emerald-700'}>{s.attendanceRate}%</b>}</td>
                    <td className="px-4 py-3">{s.assignmentsSubmitted}{s.averageMarks !== null && <span className="text-xs text-slate-400"> · avg {s.averageMarks}</span>}</td>
                    <td className="px-4 py-3">{s.testsTaken}{s.averageTestPercentage !== null && <span className="text-xs text-slate-400"> · avg {s.averageTestPercentage}%</span>}</td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{when(s.lastLoginAt)}</td>
                    <td className="px-4 py-3"><span className="admin-badge bg-slate-100 text-slate-700">{s.status.replace(/_/g, ' ')}</span></td>
                    <td className="px-4 py-3"><Flags flags={s.flags} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-sm">
              <thead><tr>{['Teacher', 'Subjects', 'Classes', 'Assignments 30d', 'Graded 30d', 'Attendance marked 30d', 'Last sign-in', 'Alerts'].map((h) => <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {(data.rows as Awaited<ReturnType<typeof getTeacherMonitoring>>['rows']).map((t) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3"><Link href={`/users/${t.id}`} className="font-semibold text-blue-700">{t.name}</Link><p className="text-xs text-slate-400">{t.email} · {t.role}</p>{t.pendingApprovals > 0 && <Link href="/approvals" className="admin-badge mt-1 bg-amber-100 text-amber-800">{t.pendingApprovals} awaiting approval</Link>}</td>
                    <td className="px-4 py-3 text-slate-600 max-w-[200px]">{t.subjects.length ? t.subjects.join(', ') : '—'}</td>
                    <td className="px-4 py-3">{t.batches} batches<p className="text-xs text-slate-400">{t.timetableSlots} timetable slots</p></td>
                    <td className="px-4 py-3">{t.assignments30d}<span className="text-xs text-slate-400"> / {t.assignmentsTotal} total</span></td>
                    <td className="px-4 py-3">{t.graded30d}</td>
                    <td className="px-4 py-3">{t.attendanceMarked30d}</td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{when(t.lastLoginAt)}</td>
                    <td className="px-4 py-3"><Flags flags={t.flags} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {data.rows.length === 0 && <p className="p-6 text-sm text-slate-500">No {portal}s match these filters.</p>}
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
          <span>{data.pagination.total} {portal}(s) · page {data.pagination.page} of {data.pagination.pages}</span>
          <span className="flex gap-2">
            {data.pagination.page > 1 && <Link className="admin-chip" href={qs({ page: String(data.pagination.page - 1) })}>Previous</Link>}
            {data.pagination.page < data.pagination.pages && <Link className="admin-chip" href={qs({ page: String(data.pagination.page + 1) })}>Next</Link>}
          </span>
        </div>
      </div>
    </div>
  );
}
