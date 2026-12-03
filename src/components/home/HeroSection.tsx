'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Languages,
  Search,
  Sparkles,
  Trophy,
} from 'lucide-react';

const pathways = [
  {
    icon: GraduationCap,
    title: 'Entrance exam prep',
    description: 'JEE Main, JEE Advanced, and NEET UG.',
    href: '/entrance-exams',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: Languages,
    title: 'Language subjects',
    description: 'Japanese, Tamil, English, German, and French.',
    href: '/languages',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    icon: BookOpen,
    title: 'School Boards & Tuition',
    description: 'CBSE, IB & Cambridge IGCSE structured batches.',
    href: '/boards',
    color: 'bg-teal-100 text-teal-700',
  },
  {
    icon: Trophy,
    title: 'Activities & Olympiads',
    description: 'Robotics, coding, debates, IMO, NSO & IEO.',
    href: '/activities',
    color: 'bg-blue-100 text-blue-700',
  },
];

const highlights = [
  'JEE & NEET preparation',
  'Online & offline learning',
  'CBSE · IB · IGCSE',
  'Chennai, Tamil Nadu',
];

export default function HeroSection() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-teal-50/50 to-amber-50/50 pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-amber-200/25 blur-3xl" />

      <div className="container-wide relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-800 shadow-sm">
              <Sparkles className="h-4 w-4 text-accent-500" />
              Learning pathways for every goal
            </div>

            <h1 className="mb-5 text-balance text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Unlock Your
              <span className="mt-1 block bg-gradient-to-r from-brand-700 via-brand-600 to-accent-600 bg-clip-text text-transparent">
                Academic Potential
              </span>
            </h1>

            <p className="mx-auto mb-6 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0">
              Explore learning pathways and preparation for JEE Main, JEE Advanced, and NEET UG.
            </p>

            <form
              onSubmit={handleSearch}
              className="mx-auto mb-6 flex max-w-xl items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm lg:mx-0"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search courses, CBSE, NEET, JEE, Japanese..."
                aria-label="Search courses and programmes"
                className="w-full bg-transparent px-2 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-brand-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-800"
              >
                Search
              </button>
            </form>

            <div className="mb-8 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {highlights.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm"
                >
                  {label}
                </span>
              ))}
            </div>

            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/courses"
                className="btn rounded-xl bg-accent-500 px-7 py-3.5 font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-accent-600"
              >
                Explore Courses
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/diagnostic-test"
                className="btn rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-800 shadow-sm transition hover:border-brand-400 hover:bg-teal-50/40"
              >
                <ClipboardCheck className="h-5 w-5 text-brand-700" />
                Diagnostic Test
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pathways.map(({ icon: Icon, title, description, href, color }) => (
              <Link
                key={title}
                href={href}
                className="group min-h-44 rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg"
              >
                <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h2 className="mb-1.5 font-display text-lg font-bold text-slate-900 group-hover:text-brand-700">
                  {title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
