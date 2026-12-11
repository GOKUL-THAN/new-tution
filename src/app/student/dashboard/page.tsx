import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, GraduationCap, ClipboardCheck, Calendar, Video, HelpCircle, ArrowRight } from 'lucide-react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Student Dashboard',
  robots: { index: false, follow: false },
};

export default async function StudentDashboardPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== 'STUDENT') redirect('/login');

  const [enrolments, attempts, liveSessions, openDoubts, unreadNotifs, studentProfile] =
    await Promise.all([
      prisma.enrolment.findMany({
        where: { userId: user.id },
        include: {
          course: {
            select: { title: true, slug: true, shortDescription: true, level: true },
          },
        },
        orderBy: { enrolledAt: 'desc' },
      }),
      prisma.testAttempt.findMany({
        where: { userId: user.id, status: { in: ['SUBMITTED', 'GRADED'] } },
        include: { test: { select: { title: true } } },
        orderBy: { submittedAt: 'desc' },
        take: 5,
      }),
      prisma.liveSession.findMany({
        where: { startTime: { gte: new Date(Date.now() - 2 * 60 * 60 * 1000) } },
        orderBy: { startTime: 'asc' },
        take: 4,
      }),
      prisma.doubt.count({ where: { userId: user.id, status: { in: ['OPEN', 'ASSIGNED'] } } }),
      prisma.notification.count({ where: { userId: user.id, isRead: false } }),
      prisma.studentProfile.findUnique({
        where: { userId: user.id },
        include: { attendances: { take: 30 } },
      }),
    ]);

  const completedCount = enrolments.filter((e) => e.status === 'COMPLETED').length;
  const totalAttendance = studentProfile?.attendances.length ?? 0;
  const presentCount =
    studentProfile?.attendances.filter((a) => a.status === 'PRESENT' || a.status === 'LATE').length ?? 0;
  const attendancePct = totalAttendance > 0 ? Math.round((presentCount / totalAttendance) * 100) : null;

  return (
    <div className="max-w-6xl space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-700">Student Dashboard</p>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mt-1">
            Welcome back, {user.firstName}
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Track your enrolled courses, mock tests, attendance, and study roadmap.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/student/diagnostic" className="btn-secondary px-4 py-2 text-xs">
            Diagnostic Test
          </Link>
          <Link href="/student/practice" className="btn-primary px-4 py-2 text-xs">
            Start Practice Drill
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5">
          <p className="text-xs font-medium text-gray-500">Enrolled Courses</p>
          <p className="text-2xl font-display font-bold text-gray-900 mt-1">{enrolments.length}</p>
          <p className="text-xs text-emerald-600 mt-1">{completedCount} completed</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-medium text-gray-500">Tests Completed</p>
          <p className="text-2xl font-display font-bold text-gray-900 mt-1">{attempts.length}</p>
          <Link href="/student/results" className="text-xs text-brand-600 hover:underline mt-1 inline-block">
            View results →
          </Link>
        </div>
        <div className="card p-5">
          <p className="text-xs font-medium text-gray-500">Attendance Rate</p>
          <p className="text-2xl font-display font-bold text-gray-900 mt-1">
            {attendancePct !== null ? `${attendancePct}%` : '—'}
          </p>
          <p className="text-xs text-gray-400 mt-1">{totalAttendance} recorded sessions</p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-medium text-gray-500">Open Doubts &amp; Alerts</p>
          <p className="text-2xl font-display font-bold text-gray-900 mt-1">{openDoubts} / {unreadNotifs}</p>
          <Link href="/student/notifications" className="text-xs text-brand-600 hover:underline mt-1 inline-block">
            {unreadNotifs} unread alerts →
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-display font-bold text-gray-900">Your Enrolled Courses</h2>
            <Link href="/student/courses" className="text-xs font-semibold text-brand-700 hover:underline">
              View All
            </Link>
          </div>

          {enrolments.length === 0 ? (
            <div className="card p-8 text-center">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center mx-auto mb-3">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900">No course enrolments yet</h3>
              <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
                Explore the Course Catalogue to enrol in a free or paid course, or take a Diagnostic Test first.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mt-4">
                <Link href="/admissions" className="btn-primary text-xs px-4 py-2">Explore Admissions</Link>
                <Link href="/student/diagnostic" className="btn-secondary text-xs px-4 py-2">Take Diagnostic Test</Link>
              </div>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {enrolments.map((enrolment) => {
                const progress = Math.min(100, Math.max(0, Math.round(enrolment.progress)));
                return (
                  <article key={enrolment.id} className="card p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                          {enrolment.status}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm">{enrolment.course.title}</h3>
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Progress</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                          <div className="h-full rounded-full bg-brand-600" style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/student/courses/${enrolment.course.slug}`}
                      className="inline-flex items-center gap-1 mt-4 text-xs font-bold text-brand-700 hover:underline"
                    >
                      Open Course Player <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="font-display font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
              <Video className="w-4 h-4 text-brand-600" /> Upcoming Live Sessions
            </h2>
            {liveSessions.length === 0 ? (
              <p className="text-xs text-gray-500">No upcoming live classes scheduled yet.</p>
            ) : (
              <div className="space-y-3">
                {liveSessions.map((ls) => (
                  <div key={ls.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="font-semibold text-xs text-slate-900">{ls.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {new Date(ls.startTime).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                    {ls.meetingUrl && (
                      <a href={ls.meetingUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold text-brand-700 hover:underline mt-1 inline-block">
                        Join {ls.provider || 'Live Class'} →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card p-5">
            <h2 className="font-display font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-brand-600" /> Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link href="/student/tests" className="p-3 rounded-xl bg-slate-50 hover:bg-brand-50 font-medium text-slate-700 flex items-center gap-2">
                <ClipboardCheck className="w-4 h-4 text-brand-600" /> Mock Tests
              </Link>
              <Link href="/student/assignments" className="p-3 rounded-xl bg-slate-50 hover:bg-brand-50 font-medium text-slate-700 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand-600" /> Assignments
              </Link>
              <Link href="/student/doubts" className="p-3 rounded-xl bg-slate-50 hover:bg-brand-50 font-medium text-slate-700 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-brand-600" /> Ask Doubt
              </Link>
              <Link href="/student/planner" className="p-3 rounded-xl bg-slate-50 hover:bg-brand-50 font-medium text-slate-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-600" /> Study Plan
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
