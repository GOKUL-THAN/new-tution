import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, GraduationCap, ClipboardList, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Admissions — Enrol at Global Minds Academy',
  description:
    'Find out how to enrol at Global Minds Academy. Step-by-step admission process for Classes 6–12, JEE, NEET, and all board programmes.',
};

const steps = [
  {
    icon: ClipboardList,
    title: 'Submit an Enquiry',
    desc: 'Tell us about the learner, their class, and the programme they are interested in.',
  },
  {
    icon: Users,
    title: 'Discuss Your Learning Goals',
    desc: 'Share the learner’s goals and ask about programme details and availability.',
  },
  {
    icon: GraduationCap,
    title: 'Choose Your Programme',
    desc: 'Review the available class, schedule, and learning format options.',
  },
  {
    icon: CheckCircle2,
    title: 'Create an Account',
    desc: 'Register online to create an account and explore the available learning resources.',
  },
];

const programmes = [
  { name: 'School Tuition', classes: 'Classes 6–12', format: 'Online & Offline' },
  { name: 'JEE Main & Advanced', classes: 'Classes 11–12 & Repeaters', format: 'Online' },
  { name: 'NEET UG Preparation', classes: 'Classes 11–12 & Repeaters', format: 'Online' },
  { name: 'Olympiad Preparation', classes: 'Classes 6–12', format: 'Online' },
  { name: 'Diagnostic & Foundation', classes: 'Classes 6–10', format: 'Online' },
];

export default function AdmissionsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero — Premium Light Theme */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="container-wide relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              Admissions &amp; Enrolment
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
              Admissions & <span className="text-blue-600">Enrolment</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
              Simple, transparent, and student-first. Enrol in the programme that fits your academic goals and learning style.
            </p>
          </div>
        </section>

        {/* Enrolment Steps */}
        <section className="section-padding">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">How to Enrol</h2>
            <p className="section-subtitle text-center mb-12">Our admission process is quick and straightforward.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {steps.map((step, i) => (
                <div key={i} className="card p-6 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-7 h-7 text-brand-600" />
                  </div>
                  <div className="text-xs font-bold text-brand-500 uppercase tracking-wider mb-2">Step {i + 1}</div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Programmes */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Programmes Available</h2>
            <p className="section-subtitle text-center mb-12">A programme for every class, board, and goal.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {programmes.map((prog, i) => (
                <div key={i} className="card p-5">
                  <h3 className="font-semibold text-gray-900 text-sm mb-2">{prog.name}</h3>
                  <div className="flex flex-col gap-1">
                    <span className="badge bg-brand-50 text-brand-700 text-xs w-fit">{prog.classes}</span>
                    <span className="badge bg-gray-100 text-gray-600 text-xs w-fit">{prog.format}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="section-title mb-3">Have Questions?</h2>
              <p className="section-subtitle mb-8">
                Use the enquiry form to ask about programme details and current availability.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-primary">
                  Send an Enquiry <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/register" className="btn-secondary">
                  Register Online
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
