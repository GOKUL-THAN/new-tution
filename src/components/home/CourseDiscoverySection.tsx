import Link from 'next/link';
import {
  ArrowUpRight,
  Atom,
  BookOpenCheck,
  GraduationCap,
  Stethoscope,
} from 'lucide-react';

const learningAreas = [
  {
    title: 'School tuition',
    description: 'Build subject confidence with class-wise learning support.',
    detail: 'Classes 6–12',
    href: '/school-tuition',
    icon: GraduationCap,
    tone: 'from-teal-700 to-cyan-600',
  },
  {
    title: 'Board learning',
    description: 'Explore curricula, class pages, and official board resources.',
    detail: 'CBSE · ICSE · IB · IGCSE',
    href: '/boards',
    icon: BookOpenCheck,
    tone: 'from-indigo-700 to-blue-600',
  },
  {
    title: 'JEE preparation',
    description: 'Review exam information and practise key concepts.',
    detail: 'Main & Advanced',
    href: '/jee-main',
    icon: Atom,
    tone: 'from-violet-700 to-purple-600',
  },
  {
    title: 'NEET preparation',
    description: 'Explore biology, physics, and chemistry preparation.',
    detail: 'NEET UG',
    href: '/neet',
    icon: Stethoscope,
    tone: 'from-emerald-700 to-green-600',
  },
];

export default function CourseDiscoverySection() {
  return (
    <section className="section-padding bg-white" id="learning-areas">
      <div className="container-wide">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-700">
              Find your next step
            </p>
            <h2 className="section-title mb-3">
              Explore learning <span className="gradient-text">that fits</span>
            </h2>
            <p className="section-subtitle">
              Choose a subject area or exam goal to find the right resources.
            </p>
          </div>
          <Link href="/courses" className="btn-secondary shrink-0 self-start sm:self-auto">
            Browse all courses
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {learningAreas.map(({ title, description, detail, href, icon: Icon, tone }) => (
            <Link
              key={title}
              href={href}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl"
            >
              <div className={`bg-gradient-to-br ${tone} relative flex h-32 items-end p-5`}>
                <div className="absolute -right-4 -top-6 h-28 w-28 rounded-full border-[18px] border-white/10" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur">
                  <Icon className="h-6 w-6" />
                </span>
                <ArrowUpRight className="absolute right-5 top-5 h-5 w-5 text-white/80 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <div className="p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-700">{detail}</p>
                <h3 className="mb-2 font-display text-xl font-bold text-slate-900">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
