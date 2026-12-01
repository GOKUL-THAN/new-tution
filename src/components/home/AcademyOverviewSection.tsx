import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import StudyIllustration from '@/components/illustrations/StudyIllustration';

const approach = [
  'Start with the subjects and goals that matter to you',
  'Use structured resources to build understanding step by step',
  'Practise regularly and revisit areas that need more attention',
];

export default function AcademyOverviewSection() {
  return (
    <section className="section-padding overflow-hidden bg-slate-50/70" id="about-learning">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-teal-100 to-amber-100/70" />
          <div className="relative rounded-[2rem] border border-white bg-white p-4 shadow-lg sm:p-7">
            <StudyIllustration className="h-auto w-full" />
            <div className="absolute bottom-5 left-5 rounded-xl bg-white px-4 py-3 shadow-md sm:bottom-8 sm:left-8">
              <p className="text-xs font-medium text-slate-500">A clear route forward</p>
              <p className="font-bold text-slate-900">One concept at a time</p>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-700">
            Learning with purpose
          </p>
          <h2 className="section-title mb-5">
            Good learning starts with{' '}
            <span className="gradient-text">the right support.</span>
          </h2>
          <p className="mb-7 text-lg leading-relaxed text-slate-600">
            Global Minds Academy brings school learning, board information, and
            exam preparation together in one place. Find helpful resources, build
            strong foundations, and take your next step with confidence.
          </p>

          <ul className="mb-8 space-y-4">
            {approach.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link href="/about" className="btn-primary">
            About the academy
            <ArrowRight className="h-4 w-4" />
          </Link>

          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-slate-200 pt-6">
            {[
              ['6–12', 'School classes'],
              ['4', 'Board pathways'],
              ['2', 'Learning languages'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-black text-brand-800">{value}</p>
                <p className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
