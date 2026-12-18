import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { hasPermission } from '@/lib/rbac';
import prisma from '@/lib/db';
import ReviewButtons from './ReviewButtons';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Teacher Approvals — Admin', robots: { index: false, follow: false } };

export default async function ApprovalsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  if (!hasPermission(user.role, 'approvals:review')) redirect('/');

  const [pending, reviewed] = await Promise.all([
    prisma.changeRequest.findMany({ where: { status: 'PENDING' }, orderBy: { createdAt: 'asc' }, take: 100 }),
    prisma.changeRequest.findMany({ where: { status: { not: 'PENDING' } }, orderBy: { reviewedAt: 'desc' }, take: 15 }),
  ]);
  const users = await prisma.user.findMany({ where: { id: { in: [...pending, ...reviewed].map((r) => r.requesterId) } }, select: { id: true, firstName: true, lastName: true, email: true } });
  const who = (id: string) => users.find((u) => u.id === id);

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1>Teacher Approvals</h1>
        <p className="admin-subtitle">Credential and subject updates submitted by teachers take effect only after you approve them.</p>
      </div>

      <section className="card divide-y divide-slate-100">
        <h2 className="px-5 py-4 font-display font-bold text-slate-900">Awaiting review ({pending.length})</h2>
        {pending.length === 0 && <p className="px-5 py-6 text-sm text-slate-500">Nothing is waiting for approval.</p>}
        {pending.map((r) => {
          const t = who(r.requesterId);
          return (
            <div key={r.id} className="space-y-3 px-5 py-4">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                {t ? <Link href={`/users/${t.id}`} className="font-semibold text-blue-700">{t.firstName} {t.lastName}</Link> : <b>Unknown teacher</b>}
                <span className="text-slate-400">{r.createdAt.toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })}</span>
              </div>
              <p className="text-sm text-slate-800">{r.summary}</p>
              <pre className="overflow-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-700">{JSON.stringify(r.payload, null, 2)}</pre>
              <ReviewButtons id={r.id} />
            </div>
          );
        })}
      </section>

      {reviewed.length > 0 && (
        <section className="card p-5">
          <h2 className="mb-3 font-display font-bold text-slate-900">Recently reviewed</h2>
          <ul className="divide-y divide-slate-100 text-sm">
            {reviewed.map((r) => <li key={r.id} className="flex flex-wrap items-center gap-2 py-2"><span className={`admin-badge ${r.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>{r.status}</span><span>{who(r.requesterId)?.email}</span><span className="truncate text-slate-500">{r.summary}</span></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
