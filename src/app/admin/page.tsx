import {
  Users, BookOpen, ClipboardCheck, MessageSquare,
  CreditCard, TrendingUp, AlertCircle, CheckCircle2, Calendar,
} from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import prisma from '@/lib/db';
import StatsCard from '@/components/ui/StatsCard';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Admin Dashboard — Global Minds Academy',
  robots: { index: false, follow: false },
};

async function getAdminStats() {
  try {
    const [
      totalUsers, totalStudents, totalTeachers, totalCourses,
      publishedCourses, totalEnrolments, totalTests, totalEnquiries,
      newEnquiries, enrolledEnquiries, activeBatches, paidInvoicesSum, pendingInvoicesCount,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.user.count({ where: { role: 'TEACHER' } }),
      prisma.course.count(),
      prisma.course.count({ where: { status: 'PUBLISHED' } }),
      prisma.enrolment.count(),
      prisma.test.count(),
      prisma.enquiry.count(),
      prisma.enquiry.count({ where: { status: 'NEW' } }),
      prisma.enquiry.count({ where: { status: 'ENROLLED' } }),
      prisma.batch.count({ where: { status: 'ACTIVE' } }),
      prisma.feeInvoice.aggregate({ _sum: { paidPaise: true } }),
      prisma.feeInvoice.count({ where: { status: { in: ['PENDING', 'PARTIAL', 'OVERDUE'] } } }),
    ]);

    const conversionRate =
      totalEnquiries > 0 ? Math.round((enrolledEnquiries / totalEnquiries) * 100) : 0;

    return {
      totalUsers, totalStudents, totalTeachers, totalCourses,
      publishedCourses, totalEnrolments, totalTests, totalEnquiries,
      newEnquiries, conversionRate, activeBatches,
      feeCollectedInr: Math.round((paidInvoicesSum._sum.paidPaise ?? 0) / 100),
      pendingInvoicesCount,
    };
  } catch {
    return {
      totalUsers: 0, totalStudents: 0, totalTeachers: 0, totalCourses: 0,
      publishedCourses: 0, totalEnrolments: 0, totalTests: 0, totalEnquiries: 0,
      newEnquiries: 0, conversionRate: 0, activeBatches: 0, feeCollectedInr: 0, pendingInvoicesCount: 0,
    };
  }
}

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const stats = await getAdminStats();

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Live platform overview, admissions funnel, academics &amp; finance</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard icon={Users} label="Total Users" value={stats.totalUsers} colorClass="bg-blue-100 text-blue-600" />
        <StatsCard icon={Users} label="Students" value={stats.totalStudents} colorClass="bg-violet-100 text-violet-600" />
        <StatsCard icon={Users} label="Faculty" value={stats.totalTeachers} colorClass="bg-emerald-100 text-emerald-600" />
        <StatsCard icon={BookOpen} label="Published Courses" value={`${stats.publishedCourses}/${stats.totalCourses}`} colorClass="bg-amber-100 text-amber-600" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard icon={TrendingUp} label="Enrolments" value={stats.totalEnrolments} colorClass="bg-cyan-100 text-cyan-600" />
        <StatsCard icon={Calendar} label="Active Batches" value={stats.activeBatches} colorClass="bg-teal-100 text-teal-600" />
        <StatsCard icon={MessageSquare} label="Enquiries (Conv %)" value={`${stats.totalEnquiries} (${stats.conversionRate}%)`} colorClass="bg-indigo-100 text-indigo-600" />
        <StatsCard icon={CreditCard} label="Fee Collections" value={`₹${stats.feeCollectedInr.toLocaleString('en-IN')}`} colorClass="bg-orange-100 text-orange-600" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.newEnquiries > 0 && (
          <Link href="/admin/enquiries" className="card border-l-4 border-l-amber-500 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <div>
                <p className="font-semibold text-gray-900 text-sm">{stats.newEnquiries} New Enquiries</p>
                <p className="text-xs text-gray-500">Follow up &amp; convert admissions</p>
              </div>
            </div>
          </Link>
        )}

        <Link href="/admin/courses" className="card p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-brand-600" />
            <div>
              <p className="font-semibold text-gray-900 text-sm">Manage Courses</p>
              <p className="text-xs text-gray-500">Create, edit &amp; publish courses</p>
            </div>
          </div>
        </Link>

        <Link href="/admin/tuitions" className="card p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-brand-600" />
            <div>
              <p className="font-semibold text-gray-900 text-sm">Tuitions, Batches &amp; Timetable</p>
              <p className="text-xs text-gray-500">{stats.activeBatches} active batches</p>
            </div>
          </div>
        </Link>

        <Link href="/admin/tests" className="card p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <ClipboardCheck className="w-5 h-5 text-brand-600" />
            <div>
              <p className="font-semibold text-gray-900 text-sm">Tests &amp; Question Bank</p>
              <p className="text-xs text-gray-500">{stats.totalTests} tests configured</p>
            </div>
          </div>
        </Link>

        <Link href="/admin/payments" className="card p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-brand-600" />
            <div>
              <p className="font-semibold text-gray-900 text-sm">Fees, Invoices &amp; Refunds</p>
              <p className="text-xs text-gray-500">{stats.pendingInvoicesCount} pending invoices</p>
            </div>
          </div>
        </Link>

        <Link href="/admin/health" className="card p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <div>
              <p className="font-semibold text-gray-900 text-sm">System Health</p>
              <p className="text-xs text-gray-500">Check DB, auth &amp; provider status</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
