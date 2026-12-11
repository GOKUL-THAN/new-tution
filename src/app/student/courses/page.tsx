import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'My Courses — Student Portal' };

export default async function StudentCoursesPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const enrolments = await prisma.enrolment.findMany({
    where: { userId: user.id },
    include: {
      course: {
        include: {
          subject: { select: { name: true } },
          modules: { include: { lessons: { select: { id: true } } } },
        },
      },
    },
    orderBy: { enrolledAt: 'desc' },
  });

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">My Enrolled Courses</h1>
          <p className="text-sm text-gray-500 mt-1">Open any course to watch lessons, read notes, and download materials.</p>
        </div>
        <Link href="/admissions" className="btn-secondary text-xs px-4 py-2">
          Explore Admissions
        </Link>
      </div>

      {enrolments.length === 0 ? (
        <div className="card p-10 text-center">
          <BookOpen className="w-10 h-10 text-brand-600 mx-auto mb-3" />
          <p className="font-semibold text-gray-900">You are not enrolled in any courses yet.</p>
          <Link href="/admissions" className="btn-primary mt-4 text-xs px-5 py-2.5">
            Explore Admissions
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {enrolments.map((enr) => {
            const lessonCount = enr.course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
            const pct = Math.min(100, Math.round(enr.progress));
            return (
              <div key={enr.id} className="card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="badge-primary text-[11px]">{enr.course.subject?.name || 'Course'}</span>
                    <span className="text-xs font-semibold text-gray-500">{enr.status}</span>
                  </div>
                  <h2 className="font-display font-bold text-gray-900 text-lg mb-1">{enr.course.title}</h2>
                  <p className="text-xs text-gray-500 mb-4">{lessonCount} lessons · {enr.course.modules.length} modules</p>
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Completion</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full bg-brand-600 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
                <Link href={`/student/courses/${enr.course.slug}`} className="btn-primary w-full py-2.5 text-xs">
                  Open Course Player <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
