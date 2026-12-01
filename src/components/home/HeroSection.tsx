'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Languages,
  Sparkles,
  Target,
} from 'lucide-react';

const pathways = [
  {
    icon: BookOpen,
    title: 'Multi-board curriculum',
    description: 'CBSE, ICSE, IB, and IGCSE information.',
    href: '/boards',
    color: 'bg-teal-100 text-teal-700',
  },
  {
    icon: GraduationCap,
    title: 'Entrance exam prep',
    description: 'JEE Main, JEE Advanced, and NEET UG.',
    href: '/entrance-exams',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: Target,
    title: 'Classes and subjects',
    description: 'Explore school learning for Classes 6–12.',
    href: '/classes',
    color: 'bg-rose-100 text-rose-700',
  },
  {
    icon: Languages,
    title: 'Language subjects',
    description: 'Japanese, Tamil, English, German, and French.',
    href: '/subjects',
    color: 'bg-orange-100 text-orange-700',
  },
];

const highlights = ['Classes 6–12', 'JEE & NEET', 'Board learning'];

export default function HeroSection() {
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

            <p className="mx-auto mb-7 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0">
              Explore school subjects, board information, and preparation resources for
              JEE Main, JEE Advanced, and NEET UG.
            </p>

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
                href="/boards"
                className="btn rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-800 shadow-sm transition hover:border-brand-500 hover:text-brand-700"
              >
                Browse Boards
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pathways.map(({ icon: Icon, title, description, href, color }) => (
              <Link
                key={title}
                href={href}
                className="group min-h-48 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}>
                  <Icon className="h-7 w-7" />
                </span>
                <h2 className="mb-2 font-display text-lg font-bold text-slate-900 group-hover:text-brand-700">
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
