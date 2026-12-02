import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getParentLinkedChildren } from '@/lib/parentData';
import { Users, TrendingUp, Calendar, ClipboardCheck, CreditCard, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Parent Dashboard' };

export default async function ParentDashboardPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const links = await getParentLinkedChildren(user.id);

  return (
    <div className="max-w-6xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-amber-700">Parent &amp; Guardian Portal</p>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mt-1">
            Welcome, {user.firstName}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor your linked children&apos;s academic progress, attendance, test performance, and fee records.
          </p>
        </div>
        <Link href="/parent/children" className="btn-primary text-xs px-4 py-2.5">
          <Users className="w-4 h-4" /> Manage Linked Children
        </Link>
      </div>

      {links.length === 0 ? (
        <div className="card p-10 text-center space-y-3">
          <Users className="w-12 h-12 text-amber-600 mx-auto" />
          <h2 className="font-display font-bold text-lg text-gray-900">No children linked yet</h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Link your child&apos;s student email address to view their course progress, attendance, and test results.
          </p>
          <Link href="/parent/children" className="btn-primary text-xs px-5 py-2.5 inline-flex">
            Link a Child Account <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {links.map((link) => {
            const st = link.student;
            const totalAtt = st.attendances.length;
            const presentAtt = st.attendances.filter((a) => a.status === 'PRESENT' || a.status === 'LATE').length;
            const attPct = totalAtt > 0 ? Math.round((presentAtt / totalAtt) * 100) : null;
            const pendingFees = st.feeInvoices.filter((f) => f.status !== 'PAID' && f.status !== 'REFUNDED').length;

            return (
              <div key={link.id} className="card p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
                  <div>
                    <h2 className="font-display font-bold text-xl text-gray-900">
                      {st.user.firstName} {st.user.lastName}
                    </h2>
                    <p className="text-xs text-gray-500">
                      {st.user.email} {st.board ? `· ${st.board.shortName}` : ''} {st.class ? `· ${st.class.name}` : ''}
                    </p>
                  </div>
                  <span className="badge-primary text-xs">Linked &amp; Verified</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <Link href="/parent/progress" className="p-4 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100">
                    <TrendingUp className="w-4 h-4 text-brand-600 mb-1" />
                    <p className="text-xs text-gray-500">Enrolled Courses</p>
                    <p className="text-xl font-bold text-gray-900">{st.user.enrolments.length}</p>
                  </Link>
                  <Link href="/parent/attendance" className="p-4 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100">
                    <Calendar className="w-4 h-4 text-emerald-600 mb-1" />
                    <p className="text-xs text-gray-500">Attendance</p>
                    <p className="text-xl font-bold text-gray-900">{attPct !== null ? `${attPct}%` : '—'}</p>
                  </Link>
                  <Link href="/parent/test-results" className="p-4 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100">
                    <ClipboardCheck className="w-4 h-4 text-blue-600 mb-1" />
                    <p className="text-xs text-gray-500">Tests Taken</p>
                    <p className="text-xl font-bold text-gray-900">{st.user.testAttempts.length}</p>
                  </Link>
                  <Link href="/parent/fees" className="p-4 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100">
                    <CreditCard className="w-4 h-4 text-amber-600 mb-1" />
                    <p className="text-xs text-gray-500">Pending Invoices</p>
                    <p className="text-xl font-bold text-gray-900">{pendingFees}</p>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
