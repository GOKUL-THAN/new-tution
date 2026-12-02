'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu, X, ChevronDown, BookOpen, FlaskConical, Award,
  GraduationCap, Trophy, Users, Globe, Target, Search,
  FileText as FileIcon, Atom, Zap, ClipboardCheck, Calendar,
} from 'lucide-react';

const navigation = [
  { label: 'Home', href: '/' },
  {
    label: 'Tuitions',
    children: [
      { label: 'School Tuition', href: '/school-tuition', icon: BookOpen, desc: 'All boards · Classes 6–12' },
      { label: 'CBSE Board', href: '/boards/cbse', icon: FileIcon, desc: 'National curriculum' },
      { label: 'ICSE / ISC Board', href: '/boards/icse', icon: FileIcon, desc: 'CISCE curriculum' },
      { label: 'TN State Board', href: '/boards/tn-state-board', icon: FileIcon, desc: 'Samacheer Kalvi' },
      { label: 'TN Matriculation', href: '/boards/tn-matriculation', icon: FileIcon, desc: 'Tamil Nadu Matric' },
      { label: 'IB Board', href: '/boards/ib', icon: FileIcon, desc: 'International Baccalaureate' },
      { label: 'IGCSE Board', href: '/boards/igcse', icon: FileIcon, desc: 'Cambridge curriculum' },
    ],
  },
  {
    label: 'Courses',
    children: [
      { label: 'All Academy Courses', href: '/courses', icon: BookOpen, desc: 'Browse published courses & syllabus' },
      { label: 'Batches & Timings', href: '/batches', icon: Calendar, desc: 'Schedules, fees & intake dates' },
      { label: 'Online Learning', href: '/online-learning', icon: Globe, desc: 'Live & recorded interactive LMS' },
      { label: 'Offline Classes', href: '/offline-classes', icon: Users, desc: 'Perumbakkam classroom batches' },
    ],
  },
  {
    label: 'Curricular Activities',
    badge: 'New',
    children: [
      { label: 'Activities & Clubs', href: '/activities', icon: Target, desc: 'Exhibitions, robotics, coding & debates' },
      { label: 'Olympiads', href: '/olympiads', icon: Trophy, desc: 'IMO, NSO, IEO & HBCSE competitions' },
    ],
  },
  {
    label: 'Language',
    badge: 'New',
    children: [
      { label: 'Language Learning Hub', href: '/languages', icon: Globe, desc: 'Levels, audio & conversation practice' },
      { label: 'Japanese', href: '/languages/japanese', icon: Globe, desc: 'Hiragana, Katakana, Kanji & JLPT N5–N1' },
      { label: 'Tamil', href: '/languages/tamil', icon: Globe, desc: 'Samacheer & CBSE Tamil grammar & literature' },
      { label: 'English', href: '/languages/english', icon: Globe, desc: 'Grammar, comprehension, spoken & academic' },
      { label: 'German', href: '/languages/german', icon: Globe, desc: 'CEFR A1–C2 & Goethe exam pathway' },
      { label: 'French', href: '/languages/french', icon: Globe, desc: 'CEFR A1–C2 & DELF exam pathway' },
    ],
  },
  {
    label: 'Crack Exam',
    badge: 'New',
    children: [
      { label: 'JEE (Overview)', href: '/jee', icon: Atom, desc: 'JEE Main + Advanced pathway' },
      { label: 'JEE Main', href: '/jee-main', icon: FlaskConical, desc: 'NITs, IIITs entrance' },
      { label: 'JEE Advanced', href: '/jee-advanced', icon: Target, desc: 'IIT entrance exam' },
      { label: 'NEET UG', href: '/neet', icon: Award, desc: 'MBBS / Medical entrance' },
      { label: 'NEET PG', href: '/neet-pg', icon: Award, desc: 'MD / MS postgraduate medical' },
      { label: 'CUET UG', href: '/entrance-exams/cuet-ug', icon: BookOpen, desc: 'Central university admissions' },
      { label: 'Practice Hub', href: '/practice', icon: Zap, desc: 'Drills, speed tests & mock exams' },
      { label: 'Diagnostic Test', href: '/diagnostic-test', icon: ClipboardCheck, desc: 'Find your learning level' },
      { label: 'All Entrance Exams', href: '/entrance-exams', icon: GraduationCap, desc: '25+ competitive exams' },
    ],
  },
  {
    label: 'More',
    children: [
      { label: 'About the Academy', href: '/about', icon: Users, desc: 'Get to know Global Minds Academy' },
      { label: 'Admissions', href: '/admissions', icon: GraduationCap, desc: 'Enrolment process & dates' },
      { label: 'Study Planner', href: '/study-planner', icon: Calendar, desc: 'Organise daily & weekly goals' },
      { label: 'College Guide', href: '/college-guide', icon: GraduationCap, desc: 'Compare IITs, NITs, AIIMS & TN colleges' },
      { label: 'Career Paths', href: '/career-paths', icon: Target, desc: 'Career assessment & guidance' },
      { label: 'Contact Us', href: '/contact', icon: Globe, desc: 'Talk to our team' },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [portalUser, setPortalUser] = useState<{ firstName: string; role: string } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) setPortalUser(data.user);
      })
      .catch(() => {});
  }, []);

  const portalHref = !portalUser
    ? '/login'
    : portalUser.role === 'STUDENT'
    ? '/student/dashboard'
    : portalUser.role === 'PARENT'
    ? '/parent/dashboard'
    : portalUser.role === 'TEACHER' || portalUser.role === 'MENTOR'
    ? '/teacher/dashboard'
    : '/admin';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm shadow-slate-900/5 border-b border-slate-200/80'
          : 'bg-white/95 backdrop-blur-xl border-b border-slate-200/80'
      }`}
    >
      <nav className="container-wide" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <Image
              src="/logo-new.png"
              alt="Global Minds Academy"
              width={184}
              height={46}
              priority
              className="w-36 transition-transform group-hover:scale-105 xl:w-[184px]"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-1.5">
            {navigation.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative shrink-0"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() =>
                      setActiveDropdown(activeDropdown === item.label ? null : item.label)
                    }
                    className="relative flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium text-[#233b63] transition-colors hover:bg-[#f3f6fb] hover:text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                    aria-expanded={activeDropdown === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    {'badge' in item && item.badge && (
                      <span className="absolute -right-1 -top-2.5 rounded bg-white px-1 text-[9px] font-bold leading-none text-orange-600">
                        {item.badge}
                      </span>
                    )}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {activeDropdown === item.label && (
                    <div className="absolute top-full left-0 pt-2 animate-fade-in z-50">
                      <div className="bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 p-3 min-w-[270px] max-h-[75vh] overflow-y-auto">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setActiveDropdown(null)}
                            className="flex items-start gap-3 px-4 py-2.5 rounded-xl hover:bg-brand-50 transition-colors group/item"
                          >
                            {'icon' in child && child.icon && (
                              <child.icon className="w-4 h-4 text-brand-500 mt-0.5 shrink-0 group-hover/item:text-brand-600" />
                            )}
                            <div>
                              <p className="text-sm font-semibold text-gray-900 group-hover/item:text-brand-700">
                                {child.label}
                              </p>
                              {child.desc && (
                                <p className="text-xs text-gray-500 mt-0.5">{child.desc}</p>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  className="flex shrink-0 items-center whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium text-[#233b63] transition-colors hover:bg-[#f3f6fb] hover:text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/search"
              aria-label="Search site"
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-brand-700 transition-colors"
              title="Search courses, boards, languages & exams"
            >
              <Search className="w-4 h-4" />
            </Link>
            {portalUser ? (
              <Link
                href={portalHref}
                className="hidden lg:inline-flex items-center justify-center rounded-lg bg-brand-600 px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand-700"
              >
                {portalUser.firstName} · Portal
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden lg:inline-flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-[13px] font-semibold text-[#233b63] transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="hidden xl:inline-flex items-center justify-center rounded-lg bg-brand-600 px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand-700"
                >
                  Register
                </Link>
              </>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors text-slate-700 hover:bg-slate-100"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden bg-white rounded-2xl shadow-xl mt-2 mb-4 p-4 animate-fade-in border border-gray-100 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center gap-2.5 px-2 pb-4 border-b border-gray-100 mb-2">
              <Image src="/logo-new.png" alt="Global Minds Academy" width={152} height={38} priority />
            </div>

            <div className="space-y-1">
              {navigation.map((item) =>
                item.children ? (
                  <div key={item.label}>
                    <button
                      onClick={() =>
                        setActiveDropdown(activeDropdown === item.label ? null : item.label)
                      }
                      className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 rounded-xl hover:bg-brand-50"
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {activeDropdown === item.label && (
                      <div className="ml-4 space-y-1 animate-fade-in">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-2.5 text-sm text-gray-600 hover:text-brand-600 rounded-lg hover:bg-brand-50"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href!}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-gray-700 rounded-xl hover:bg-brand-50"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
              <Link
                href={portalHref}
                onClick={() => setIsOpen(false)}
                className="block w-full text-center btn-primary"
              >
                {portalUser ? `Go to Portal (${portalUser.firstName})` : 'Login'}
              </Link>
              {!portalUser && (
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center btn-secondary"
                >
                  Register
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
