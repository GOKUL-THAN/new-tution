import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { TEACHER_PORTAL_ROLES } from '@/lib/rbac';
import Sidebar from '@/components/dashboard/Sidebar';
import MobileLogoutButton from '@/components/dashboard/MobileLogoutButton';

export const metadata: Metadata = {
  title: 'Instructor Portal — Global Minds Academy',
  robots: { index: false, follow: false },
};

const teacherNavItems = [
  { icon: 'dashboard', label: 'Dashboard', href: '/teacher/dashboard' },
  { icon: 'courses', label: 'Courses & Lessons', href: '/teacher/courses' },
  { icon: 'classes', label: 'Live Classes', href: '/teacher/classes' },
  { icon: 'students', label: 'Student Roster', href: '/teacher/students' },
  { icon: 'assignments', label: 'Assignments', href: '/teacher/assignments' },
  { icon: 'attendance', label: 'Attendance', href: '/teacher/attendance' },
  { icon: 'question-bank', label: 'Question Bank', href: '/teacher/question-bank' },
  { icon: 'tests', label: 'Tests & Exams', href: '/teacher/tests' },
  { icon: 'HelpCircle', label: 'Doubt Queue', href: '/teacher/doubts' },
  { icon: 'profile', label: 'My Profile', href: '/teacher/profile' },
];

export default async function TeacherLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login?next=/teacher/dashboard');
  if (!TEACHER_PORTAL_ROLES.includes(user.role)) {
    if (user.role === 'STUDENT') redirect('/student/dashboard');
    if (user.role === 'PARENT') redirect('/parent/dashboard');
    redirect('/admin');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-brand-50/30 to-accent-50/20">
      <header className="bg-white/90 backdrop-blur-xl border-b border-brand-100 shadow-sm sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 sm:px-6 h-16">
          <Link href="/teacher/dashboard" className="flex items-center gap-2.5">
            <Image src="/logo-new.png" alt="Global Minds Academy" width={132} height={33} priority className="shrink-0" />
            <div className="hidden sm:block">
              <span className="font-display font-black text-[#0E3B43] text-sm block leading-tight">Global Minds Academy</span>
              <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">Faculty Portal</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 border-l border-gray-200 pl-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-semibold text-xs">
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <span className="hidden sm:inline text-sm font-medium text-gray-700">{user.firstName}</span>
              <MobileLogoutButton />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <Sidebar navItems={teacherNavItems} portalName="Faculty Workspace" />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 pb-20 lg:pb-8">{children}</main>
      </div>
    </div>
  );
}
