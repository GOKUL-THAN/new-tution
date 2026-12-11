import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import Sidebar from '@/components/dashboard/Sidebar';
import MobileLogoutButton from '@/components/dashboard/MobileLogoutButton';

export const metadata: Metadata = {
  title: 'Parent Portal — Global Minds Academy',
  robots: { index: false, follow: false },
};

const parentNavItems = [
  { icon: 'dashboard', label: 'Dashboard', href: '/parent/dashboard' },
  { icon: 'children', label: 'My Children', href: '/parent/children' },
  { icon: 'progress', label: 'Academic Progress', href: '/parent/progress' },
  { icon: 'attendance', label: 'Attendance', href: '/parent/attendance' },
  { icon: 'assignments', label: 'Assignments', href: '/parent/assignments' },
  { icon: 'test-results', label: 'Test Results', href: '/parent/test-results' },
  { icon: 'fees', label: 'Fees & Receipts', href: '/parent/fees' },
  { icon: 'notifications', label: 'Notifications', href: '/parent/notifications' },
  { icon: 'settings', label: 'Messages & Settings', href: '/parent/settings' },
];

export default async function ParentLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login?next=/parent/dashboard');
  if (user.role !== 'PARENT') {
    if (user.role === 'STUDENT') redirect('/student/dashboard');
    if (['TEACHER', 'MENTOR'].includes(user.role)) redirect('/teacher/dashboard');
    redirect('/admin');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-brand-50/30 to-accent-50/20">
      <header className="bg-white/90 backdrop-blur-xl border-b border-brand-100 shadow-sm sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 sm:px-6 h-16">
          <Link href="/parent/dashboard" className="flex items-center gap-2.5">
            <Image src="/logo-new.png" alt="Global Minds Academy" width={132} height={33} priority className="shrink-0" />
            <div className="hidden sm:block">
              <span className="font-display font-black text-[#0E3B43] text-sm block leading-tight">Global Minds Academy</span>
              <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider">Parent Portal</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 border-l border-gray-200 pl-3">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-semibold text-xs">
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <span className="hidden sm:inline text-sm font-medium text-gray-700">{user.firstName}</span>
              <MobileLogoutButton />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <Sidebar navItems={parentNavItems} portalName="Parent & Guardian" />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 pb-20 lg:pb-8">{children}</main>
      </div>
    </div>
  );
}
