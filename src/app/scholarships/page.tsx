import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight, Trophy, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Scholarship Enquiries — Global Minds Academy',
  description:
    'Contact Global Minds Academy to ask whether scholarship support or fee concessions are currently available.',
};

const considerations = [
  {
    name: 'Academic record',
    detail: 'Ask whether academic performance is considered for any current support.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Programme availability',
    detail: 'Options, eligibility, and terms may depend on the programme and current availability.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    name: 'Individual circumstances',
    detail: 'Contact the academy to discuss your situation and any available assistance.',
    color: 'from-blue-500 to-indigo-600',
  },
];

const steps = [
  { step: '1', title: 'Send an Enquiry', desc: 'Use the contact form to ask about current scholarship or fee-concession options.' },
  { step: '2', title: 'Review the Details', desc: 'The academy can share any current eligibility requirements and terms.' },
  { step: '3', title: 'Follow the Instructions', desc: 'If an option is available, follow the process provided by the academy.' },
];

export default function ScholarshipsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero — Premium Light Theme */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-6 shadow-xs">
                <Trophy className="w-4 h-4 text-blue-600" />
                Ask About Current Availability
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
                Scholarship <span className="text-blue-600">Enquiries</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
                Contact Global Minds Academy to ask whether scholarship support or fee concessions are currently available. Eligibility, terms, and amounts should be confirmed directly with the academy.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-colors">
                  Ask About Availability <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/courses" className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-slate-50 shadow-xs transition-colors">
                  Explore Courses
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Scholarship guidance */}
        <section className="section-padding">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">What to Ask About</h2>
            <p className="section-subtitle text-center mb-12">Support options and terms must be confirmed with the academy.</p>
            <div className="grid md:grid-cols-2 gap-6">
              {considerations.map((s) => (
                <div key={s.name} className="card p-6 sm:p-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 shadow-lg`}>
                    <CheckCircle2 className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-1">{s.name}</h3>
                  <p className="text-sm text-gray-600">{s.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-700">
              This page does not guarantee a scholarship or fee concession. Please confirm current availability and all terms directly with the academy.
            </div>
          </div>
        </section>

        {/* How to Apply */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-3xl">
            <h2 className="section-title text-center mb-3">How to Enquire</h2>
            <p className="section-subtitle text-center mb-12">Start with an enquiry to learn whether any support is available.</p>
            <div className="space-y-6">
              {steps.map((s, i) => (
                <div key={i} className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center font-display font-bold text-lg shrink-0 shadow-lg">
                    {s.step}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-display font-bold text-gray-900 mb-1">{s.title}</h3>
                    <p className="text-sm text-gray-500">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="section-padding">
          <div className="container-wide max-w-2xl text-center">
            <h2 className="section-title mb-3">Questions About Scholarships?</h2>
            <p className="section-subtitle mb-8">Our team is happy to help you understand the options available.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Ask About Scholarships <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
