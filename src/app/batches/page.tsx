import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  ArrowRight, BookOpen, FlaskConical, GraduationCap, Stethoscope, Trophy, Video,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Programmes & Tuition Options — Global Minds Academy',
  description:
    'Explore school tuition, board learning, JEE and NEET preparation, courses, and learning formats at Global Minds Academy.',
};

const programmes = [
  {
    name: 'School Tuition',
    tag: 'Classes 6–12',
    description: 'Explore tuition information and learning pathways by class, board, and subject.',
    href: '/school-tuition',
    color: 'from-blue-600 to-indigo-600',
    icon: BookOpen,
  },
  {
    name: 'JEE Main & Advanced',
    tag: 'Engineering entrance',
    description: 'Browse exam information and preparation resources for JEE Main and JEE Advanced.',
    href: '/jee',
    color: 'from-violet-700 to-violet-500',
    icon: FlaskConical,
  },
  {
    name: 'NEET UG',
    tag: 'Medical entrance',
    description: 'Explore NEET UG information, study resources, and related learning options.',
    href: '/neet',
    color: 'from-emerald-700 to-emerald-500',
    icon: Stethoscope,
  },
  {
    name: 'Boards & Classes',
    tag: 'Class and board pathways',
    description: 'Find class-level information and explore the boards supported by the academy.',
    href: '/boards',
    color: 'from-amber-500 to-orange-500',
    icon: GraduationCap,
  },
  {
    name: 'Olympiad Preparation',
    tag: 'Academic competitions',
    description: 'Review available Olympiad information and preparation guidance.',
    href: '/olympiads',
    color: 'from-orange-600 to-amber-500',
    icon: Trophy,
  },
  {
    name: 'Courses & Practice',
    tag: 'Learning resources',
    description: 'Browse published courses and practice resources available on the platform.',
    href: '/courses',
    color: 'from-rose-700 to-rose-500',
    icon: Video,
  },
];

export default function BatchesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 border-b border-slate-200/80">
          <div className="container-wide">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-900 mb-5">
                Explore learning options
              </p>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-5 tracking-tight">
                Programmes &amp; <span className="text-blue-600">Tuition</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                Explore school tuition, board learning, entrance exam preparation, and published courses.
                Contact the academy to confirm current schedules and programme availability.
              </p>
              <div className="flex flex-wrap gap-4 mt-6">
                <Link href="/contact" className="btn-primary">
                  Send an Enquiry <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/admissions" className="btn-secondary">View Enrolment Information</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Explore Programmes</h2>
            <p className="text-gray-500 text-center mb-12">
              Browse the information available for each learning pathway.
            </p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {programmes.map((programme) => (
                <article
                  key={programme.name}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`bg-gradient-to-r ${programme.color} p-6 text-white`}>
                    <programme.icon className="h-8 w-8 mb-4" aria-hidden="true" />
                    <p className="text-sm font-medium text-white/80">{programme.tag}</p>
                    <h3 className="mt-1 font-display text-xl font-bold">{programme.name}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-slate-600 mb-5">{programme.description}</p>
                    <Link
                      href={programme.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800"
                    >
                      Explore details <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide max-w-3xl text-center">
            <h2 className="section-title mb-4">Confirm Current Availability</h2>
            <p className="text-slate-600 leading-relaxed mb-7">
              Schedules, delivery formats, class sizes, fees, and eligibility can vary by programme.
              Please confirm these details with the academy before enrolling.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-primary">Ask the Academy</Link>
              <Link href="/online-learning" className="btn-secondary">Online Learning</Link>
              <Link href="/offline-classes" className="btn-secondary">Offline Classes</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
