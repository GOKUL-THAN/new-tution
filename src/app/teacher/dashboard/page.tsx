import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import prisma from '@/lib/db';
import { BookOpen, Video, ClipboardList, HelpCircle, Calendar, Users } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Instructor Dashboard' };

export default async function TeacherDashboardPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const teacher = await prisma.teacherProfile.upsert({
    where: { userId: user.id },
    create: { userId: user.id },
    update: {},
  });

  const isAdmin = ['ACADEMIC_ADMIN', 'SUPER_ADMIN'].includes(user.role);

  const [coursesCount, batchesCount, liveCount, openDoubts, pendingSubmissions] = await Promise.all([
    prisma.course.count({
      where: isAdmin ? {} : { OR: [{ instructorId: teacher.id }, { creatorId: user.id }] },
    }),
    prisma.batch.count({ where: isAdmin ? { status: 'ACTIVE' } : { teacherId: teacher.id } }),
    prisma.liveSession.count({
      where: {
        ...(isAdmin ? {} : { instructorId: teacher.id }),
        status: { in: ['SCHEDULED', 'LIVE'] },
      },
    }),
    prisma.doubt.count({ where: { status: { in: ['OPEN', 'ASSIGNED'] } } }),
    prisma.assignmentSubmission.count({
      where: {
        status: 'SUBMITTED',
        ...(isAdmin ? {} : { assignment: { teacherId: teacher.id } }),
      },
    }),
  ]);

  return (
    <div className="max-w-6xl space-y-8">
      <div>
        <p className="text-sm font-semibold text-emerald-700">Instructor Dashboard</p>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mt-1">
          Welcome, {user.firstName} {user.lastName}
        </h1>
        <p className="text-sm text-gray-500 mt-1">Manage lessons, live classes, attendance, assignments, and student doubts.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="card p-5">
          <p className="text-xs text-gray-500">Assigned Courses</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{coursesCount}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-gray-500">Active Batches</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{batchesCount}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-gray-500">Upcoming Live Classes</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{liveCount}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-gray-500">Submissions to Grade</p>
          <p className="text-2xl font-bold text-amber-700 mt-1">{pendingSubmissions}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-gray-500">Open Doubts</p>
          <p className="text-2xl font-bold text-brand-700 mt-1">{openDoubts}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { icon: BookOpen, title: 'Courses & Lessons', desc: 'Add modules, video links, and study PDFs.', href: '/teacher/courses' },
          { icon: Video, title: 'Live Classes', desc: 'Schedule classes and publish recording links.', href: '/teacher/classes' },
          { icon: Calendar, title: 'Mark Attendance', desc: 'Record online/offline attendance for students.', href: '/teacher/attendance' },
          { icon: ClipboardList, title: 'Assignments & Grading', desc: 'Create homework and grade student submissions.', href: '/teacher/assignments' },
          { icon: HelpCircle, title: 'Resolve Doubts', desc: 'Answer student questions in the doubt queue.', href: '/teacher/doubts' },
          { icon: Users, title: 'Student Roster', desc: 'Monitor student enrolments and batch progress.', href: '/teacher/students' },
        ].map((card) => (
          <Link key={card.href} href={card.href} className="card-hover p-5 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <card.icon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 text-sm">{card.title}</h2>
              <p className="text-xs text-gray-500 mt-1">{card.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
