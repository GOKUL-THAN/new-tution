import Link from 'next/link';
import { ArrowUpRight, BookOpen, ClipboardCheck, Target } from 'lucide-react';

const pathways = [
  {
    icon: BookOpen,
    title: 'Start with a subject',
    description: 'Browse class and subject pages to find topics to explore.',
    href: '/subjects',
    label: 'Subjects and classes',
  },
  {
    icon: ClipboardCheck,
    title: 'Practice with purpose',
    description: 'Use the Practice Hub to reinforce topics and review your understanding.',
    href: '/practice',
    label: 'Practice Hub',
  },
  {
    icon: Target,
    title: 'Plan your next goal',
    description: 'Explore exam pathways and study-planning resources.',
    href: '/entrance-exams',
    label: 'Exams and planning',
  },
];

export default function HomeLearningPathsSection() {
  return (
    <section className="section-padding bg-white" id="learning-paths">
      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-700">
            Learning with purpose
          </p>
          <h2 className="section-title mb-4">
            Good learning starts with <span className="gradient-text">a clear next step</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Find relevant subjects, practice resources, and guidance for your learning goals.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {pathways.map(({ icon: Icon, title, description, href, label }) => (
            <Link
              key={title}
              href={href}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-brand-700">
                <Icon className="h-6 w-6" />
              </span>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-700">
                {label}
              </p>
              <h3 className="mb-2 font-display text-xl font-bold text-slate-900 group-hover:text-brand-700">
                {title}
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-slate-600">{description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                Explore
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
