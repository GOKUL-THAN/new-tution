import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { BarChart3, Users, BookOpen, MessageSquare, Settings } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';
import { ADMIN_PANEL_ROLES, hasPermission, type Permission } from '@/lib/rbac';
import Sidebar from '@/components/dashboard/Sidebar';
import MobileLogoutButton from '@/components/dashboard/MobileLogoutButton';

const adminNavItems: { icon: string; label: string; href: string; permission?: Permission }[] = [
  { icon: 'dashboard', label: 'Dashboard', href: '/admin' },
  { icon: 'users', label: 'Users & Roles', href: '/admin/users', permission: 'users:read' },
  { icon: 'courses', label: 'Courses & LMS', href: '/admin/courses', permission: 'courses:read' },
  { icon: 'subjects', label: 'Subjects & Topics', href: '/admin/subjects', permission: 'subjects:write' },
  { icon: 'classes', label: 'Tuitions & Batches', href: '/admin/tuitions', permission: 'tuitions:manage' },
  { icon: 'question-bank', label: 'Question Bank', href: '/admin/question-bank', permission: 'questions:read' },
  { icon: 'tests', label: 'Tests & Mocks', href: '/admin/tests', permission: 'tests:write' },
  { icon: 'exams', label: 'Exam Catalogue', href: '/admin/exams', permission: 'exams:write' },
  { icon: 'enquiries', label: 'Enquiries & Admissions', href: '/admin/enquiries', permission: 'enquiries:read' },
  { icon: 'payments', label: 'Fees & Payments', href: '/admin/payments', permission: 'payments:read' },
  { icon: 'testimonials', label: 'Testimonials', href: '/admin/testimonials', permission: 'testimonials:manage' },
  { icon: 'FileText', label: 'CMS, Activities & Colleges', href: '/admin/cms', permission: 'cms:manage' },
  { icon: 'notifications', label: 'Notifications', href: '/admin/notifications', permission: 'notifications:send' },
  { icon: 'audit-logs', label: 'Audit Logs', href: '/admin/audit-logs', permission: 'audit:read' },
  { icon: 'health', label: 'System Health', href: '/admin/health', permission: 'settings:manage' },
  { icon: 'settings', label: 'Site Settings', href: '/admin/settings', permission: 'settings:manage' },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login?next=/admin');
  if (!ADMIN_PANEL_ROLES.includes(user.role)) {
    if (user.role === 'STUDENT') redirect('/student/dashboard');
    if (user.role === 'PARENT') redirect('/parent/dashboard');
    if (['TEACHER', 'MENTOR'].includes(user.role)) redirect('/teacher/dashboard');
    redirect('/login');
  }

  const visibleNav = adminNavItems.filter(
    (item) => !item.permission || hasPermission(user.role, item.permission)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-brand-50/30 to-accent-50/20">
      <header className="bg-white/90 backdrop-blur-xl border-b border-brand-100 shadow-sm sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 sm:px-6 h-16">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Image src="/logo-new.png" alt="Global Minds Academy" width={144} height={36} priority className="shrink-0" />
            <div className="hidden sm:block">
              <span className="font-display font-black text-brand-800 text-sm block leading-tight">Global Minds Academy</span>
              <span className="text-[10px] text-brand-600 font-bold uppercase tracking-wider">Admin Panel</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-semibold text-sm">
                {user.firstName[0]}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-700 leading-none">{user.firstName}</p>
                <p className="text-xs text-gray-400 mt-0.5">{user.role.replace(/_/g, ' ')}</p>
              </div>
              <MobileLogoutButton />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <Sidebar navItems={visibleNav} portalName="Administration" />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 pb-20 lg:pb-8">{children}</main>
      </div>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40" aria-label="Mobile navigation">
        <div className="flex items-center justify-around py-2">
          {[
            { icon: BarChart3, label: 'Home', href: '/admin' },
            { icon: Users, label: 'Users', href: '/admin/users' },
            { icon: BookOpen, label: 'Courses', href: '/admin/courses' },
            { icon: MessageSquare, label: 'Enquiries', href: '/admin/enquiries' },
            { icon: Settings, label: 'Settings', href: '/admin/settings' },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 px-3 py-1">
              <item.icon className="w-5 h-5 text-gray-400" aria-hidden="true" />
              <span className="text-[10px] text-gray-500">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
