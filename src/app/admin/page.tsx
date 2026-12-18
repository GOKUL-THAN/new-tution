import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarDays, CreditCard, GraduationCap, Inbox, MessageSquare, type LucideIcon } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { hasPermission } from '@/lib/rbac';
import prisma from '@/lib/db';
import { ENQUIRY_STATUS_STYLES } from '@/lib/enquiry-status';
import ControlCenter from '@/components/admin/ControlCenter';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Dashboard', robots: { index: false, follow: false } };

function Stat({ icon: Icon, label, value, note, href, tone }: { icon: LucideIcon; label: string; value: string | number; note: string; href: string; tone: string }) {
  return (
    <Link href={href} className="card admin-stat hover:-translate-y-0.5">
      <span className={`admin-stat-icon ${tone}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold text-slate-500">{label}</span>
        <span className="block text-2xl font-display font-black text-slate-900">{value}</span>
        <span className="block truncate text-xs text-slate-500">{note}</span>
      </span>
    </Link>
  );
}

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const canSeeEnquiries = hasPermission(user.role, 'enquiries:read');

  const [students, teachers, published, courses, batches, totalEnquiries, newEnquiries, enrolled, paid, pending, recent] = await Promise.all([
    prisma.user.count({ where: { role: 'STUDENT' } }),
    prisma.user.count({ where: { role: 'TEACHER' } }),
    prisma.course.count({ where: { status: 'PUBLISHED' } }),
    prisma.course.count(),
    prisma.batch.count({ where: { status: 'ACTIVE' } }),
    prisma.enquiry.count(),
    prisma.enquiry.count({ where: { status: 'NEW' } }),
    prisma.enquiry.count({ where: { status: 'ENROLLED' } }),
    prisma.feeInvoice.aggregate({ _sum: { paidPaise: true } }),
    prisma.feeInvoice.count({ where: { status: { in: ['PENDING', 'PARTIAL', 'OVERDUE'] } } }),
    canSeeEnquiries ? prisma.enquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 6 }) : Promise.resolve([]),
  ]);

  const conversion = totalEnquiries ? Math.round((enrolled / totalEnquiries) * 100) : 0;
  const collected = Math.round((paid._sum.paidPaise ?? 0) / 100).toLocaleString('en-IN');

  return (
    <div className="max-w-7xl space-y-6">
      <div>
        <h1>Welcome back, {user.firstName}</h1>
        <p className="admin-subtitle">Here is what is happening at the academy.</p>
      </div>

      {hasPermission(user.role, 'monitoring:read') && (
        <ControlCenter canSeeSecurity={hasPermission(user.role, 'security:manage')} />
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Stat icon={Inbox} label="New enquiries" value={newEnquiries} note="Waiting for a first call" href="/enquiries" tone="bg-blue-100 text-blue-700" />
        <Stat icon={MessageSquare} label="All enquiries" value={totalEnquiries} note={`${conversion}% enrolled`} href="/enquiries" tone="bg-violet-100 text-violet-700" />
        <Stat icon={GraduationCap} label="Students" value={students} note={`${teachers} faculty`} href="/users" tone="bg-emerald-100 text-emerald-700" />
        <Stat icon={BookOpen} label="Published courses" value={published} note={`${courses} in total`} href="/courses" tone="bg-sky-100 text-sky-700" />
        <Stat icon={CalendarDays} label="Active batches" value={batches} note="Timetable and tuitions" href="/tuitions" tone="bg-amber-100 text-amber-700" />
        <Stat icon={CreditCard} label="Fees collected" value={`₹${collected}`} note={`${pending} invoices pending`} href="/payments" tone="bg-rose-100 text-rose-700" />
      </div>

      {canSeeEnquiries && (
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-display font-bold text-slate-900">Latest enquiries</h2>
            <Link href="/enquiries" className="flex items-center gap-1 text-sm font-semibold text-blue-700">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {recent.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">No enquiries yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recent.map((e) => (
                <li key={e.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                  <span className="font-semibold text-slate-900">{e.name}</span>
                  <span className="text-slate-500">{e.phone}</span>
                  <span className="text-slate-500">{e.interest || 'General'}</span>
                  <span className="ml-auto text-xs text-slate-400">{e.createdAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' })}</span>
                  <span className={`admin-badge ${ENQUIRY_STATUS_STYLES[e.status] ?? 'bg-slate-100 text-slate-700'}`}>{e.status.replace(/_/g, ' ')}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
