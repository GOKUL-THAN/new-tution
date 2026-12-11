'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  Users,
  BookOpen,
  ClipboardList,
  FileText,
  Calendar,
  MessageSquare,
  CreditCard,
  Bell,
  Shield,
  Database,
  Settings,
  Layers,
  Book,
  ClipboardCheck,
  TrendingUp,
  User,
  HelpCircle,
  Clock,
  Award,
} from 'lucide-react';
import clsx from 'clsx';
import Icon3D, { type Icon3DTone } from '@/components/ui/Icon3D';

const ICON_MAP: Record<string, LucideIcon> = {
  BarChart3,
  Users,
  BookOpen,
  ClipboardList,
  FileText,
  Calendar,
  MessageSquare,
  CreditCard,
  Bell,
  Shield,
  Database,
  Settings,
  Layers,
  Book,
  ClipboardCheck,
  TrendingUp,
  User,
  HelpCircle,
  Clock,
  Award,
  dashboard: BarChart3,
  users: Users,
  courses: BookOpen,
  'question-bank': FileText,
  exams: Calendar,
  enquiries: MessageSquare,
  testimonials: MessageSquare,
  payments: CreditCard,
  notifications: Bell,
  'audit-logs': Shield,
  health: Database,
  settings: Settings,
  subjects: Book,
  tests: ClipboardCheck,
  progress: TrendingUp,
  planner: Clock,
  profile: User,
  classes: BookOpen,
  students: Users,
  assignments: ClipboardList,
  attendance: Calendar,
  children: Users,
  fees: CreditCard,
  'test-results': ClipboardCheck,
};

const ICON_TONE_MAP: Record<string, Icon3DTone> = {
  dashboard: 'blue',
  users: 'violet',
  courses: 'teal',
  'question-bank': 'amber',
  exams: 'indigo',
  enquiries: 'rose',
  testimonials: 'amber',
  payments: 'emerald',
  notifications: 'orange',
  'audit-logs': 'violet',
  health: 'emerald',
  settings: 'indigo',
  subjects: 'teal',
  tests: 'blue',
  progress: 'emerald',
  planner: 'amber',
  profile: 'blue',
  classes: 'teal',
  students: 'violet',
  assignments: 'orange',
  attendance: 'amber',
  children: 'rose',
  fees: 'emerald',
  'test-results': 'blue',
};

const ICON_IMAGE_MAP: Record<string, string> = {
  dashboard: '/icons3d/dashboard.svg',
  users: '/icons3d/users.svg',
  courses: '/icons3d/book.svg',
  'question-bank': '/icons3d/book.svg',
  exams: '/icons3d/calendar.svg',
  enquiries: '/icons3d/users.svg',
  testimonials: '/icons3d/users.svg',
  payments: '/icons3d/payment.svg',
  notifications: '/icons3d/bell.svg',
  'audit-logs': '/icons3d/settings.svg',
  health: '/icons3d/settings.svg',
  settings: '/icons3d/settings.svg',
  subjects: '/icons3d/book.svg',
  tests: '/icons3d/calendar.svg',
  progress: '/icons3d/dashboard.svg',
  planner: '/icons3d/calendar.svg',
  profile: '/icons3d/users.svg',
  classes: '/icons3d/book.svg',
  students: '/icons3d/users.svg',
  assignments: '/icons3d/book.svg',
  attendance: '/icons3d/calendar.svg',
  children: '/icons3d/users.svg',
  fees: '/icons3d/payment.svg',
  'test-results': '/icons3d/calendar.svg',
};

export interface NavItem {
  icon: LucideIcon | string;
  label: string;
  href: string;
}

interface SidebarProps {
  navItems: NavItem[];
  /** @deprecated — ignored; active state is derived from usePathname() */
  currentPath?: string;
  portalName: string;
}

export default function Sidebar({ navItems, portalName }: SidebarProps) {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white/95 backdrop-blur-xl border-r border-brand-100 shadow-xl shadow-brand-950/5 min-h-[calc(100vh-64px)] sticky top-16">
      {/* Portal label */}
      <div className="px-4 pt-4 pb-2">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3">{portalName}</p>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-4 py-2 space-y-1" aria-label={`${portalName} navigation`}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && item.href !== '/admin' && item.href !== '/student' && item.href !== '/teacher' && item.href !== '/parent' && pathname.startsWith(item.href + '/'));
          const Icon = typeof item.icon === 'string' ? (ICON_MAP[item.icon] || BookOpen) : item.icon;
          const tone =
            typeof item.icon === 'string'
              ? ICON_TONE_MAP[item.icon] ?? 'teal'
              : 'teal';

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                isActive
                  ? 'bg-gradient-to-r from-brand-100 to-accent-50 text-brand-800 font-semibold shadow-sm shadow-brand-900/10'
                  : 'text-gray-600 hover:bg-brand-50 hover:text-brand-700 hover:translate-x-0.5',
              )}
            >
              <Icon3D
                icon={Icon}
                tone={tone}
                size="sm"
                className={clsx(
                  'h-9 w-9',
                  isActive ? 'opacity-100' : 'opacity-75 saturate-[0.85]',
                )}
                imageSrc={typeof item.icon === 'string' ? ICON_IMAGE_MAP[item.icon] : undefined}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
