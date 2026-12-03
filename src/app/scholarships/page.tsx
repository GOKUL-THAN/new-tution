import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, Trophy, CheckCircle2, Star, Users, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Scholarships & Fee Concessions ÔÇö Global Minds Academy',
  description:
    'Global Minds Academy offers merit scholarships, need-based fee concessions, and early-bird discounts. Contact us to check current eligibility and availability.',
};

const scholarships = [
  {
    name: 'Merit Scholarship',
    icon: Trophy,
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50 border-amber-200',
    amount: 'Up to 50% fee concession',
    eligibility: 'Students scoring 90% or above in their previous annual or board examination.',
    how: "Submit marksheet at the time of admission. Scholarship is applied to the first academic term.",
    note: 'Merit scholarship is available subject to seat availability in the batch. Contact us to confirm current availability.',
  },
  {
    name: 'Early Bird Discount',
    icon: Star,
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-50 border-blue-200',
    amount: '10% discount on first term fees',
    eligibility: 'Students who enrol and pay fees before June 15 for the academic year starting July.',
    how: 'No separate application needed. Discount is applied automatically at registration for early enrolments.',
    note: 'Early bird discount applies to new students only. Available every year before the June batch start.',
  },
  {
    name: 'Sibling Concession',
    icon: Users,
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50 border-emerald-200',
    amount: "10% concession on second child's fees",
    eligibility: 'Families with two or more siblings enrolled simultaneously at Global Minds Academy.',
    how: "Mention sibling's name and batch at the time of admission. Concession applies to the younger sibling's fees.",
    note: 'Sibling concession cannot be combined with other concessions. Subject to batch availability.',
  },
  {
    name: 'Need-Based Support',
    icon: CheckCircle2,
    color: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50 border-violet-200',
    amount: 'Discussed on case-by-case basis',
    eligibility: 'Students from financially constrained backgrounds who demonstrate academic potential.',
    how: 'Contact the academy director directly to discuss eligibility and documentation required.',
    note: 'Need-based support is limited and subject to available capacity. All requests are handled with confidentiality.',
  },
];

const steps = [
  { step: '1', title: 'Contact Us', desc: 'Call or WhatsApp +91 91500 01234, or fill the enquiry form. Mention that you are asking about scholarships or fee concessions.' },
  { step: '2', title: 'Share Your Details', desc: "The admissions team will ask for your child's previous exam marksheet, the class and board you are enquiring for, and any other relevant information." },
  { step: '3', title: 'Confirmation', desc: 'We will confirm whether the scholarship or concession applies to your situation and what the exact fee after concession will be.' },
  { step: '4', title: 'Enrol', desc: 'Complete the admission formalities with the confirmed concession applied.' },
];

const faqs = [
  { q: 'Can I combine two concessions?', a: 'No. Only one concession or scholarship can be applied per student per term. The highest applicable concession is applied.' },
  { q: 'Is the scholarship renewed every year?', a: 'Merit scholarships are assessed each year at renewal. Students must maintain 85% or above in internal tests throughout the year to retain the concession.' },
  { q: 'Are scholarships available for JEE and NEET batches?', a: 'Yes. Scholarships and concessions apply to all programmes including JEE, NEET, and board tuition batches.' },
  { q: 'What documents are needed?', a: "Typically, the previous year's marksheet or report card. For need-based support, additional documentation may be requested." },
];

export default function ScholarshipsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 via-amber-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold mb-6">
                <Trophy className="w-4 h-4 text-amber-600" />
                Merit ┬À Early Bird ┬À Sibling ┬À Need-Based
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
                Scholarships &amp; <span className="text-amber-600">Fee Concessions</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
                Global Minds Academy offers four types of fee support to make quality education
                accessible. Merit scholarships, sibling concessions, early-bird discounts, and
                need-based support are available across all programmes ÔÇö CBSE, ICSE, TN State
                Board, JEE, and NEET.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                  Check My Eligibility <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/admissions" className="btn-secondary inline-flex">
                  Admission Process
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Scholarship cards */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Available Support</h2>
            <p className="section-subtitle text-center mb-12">
              All concessions are subject to availability. Contact us on <strong>+91 91500 01234</strong> to confirm current terms.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {scholarships.map((s) => (
                <div key={s.name} className={`rounded-2xl border p-6 ${s.bg}`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4 shadow-md`}>
                    <s.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-1">{s.name}</h3>
                  <p className="text-brand-600 font-bold text-sm mb-3">{s.amount}</p>
                  <div className="space-y-2 mb-4">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Eligibility</p>
                      <p className="text-sm text-gray-700">{s.eligibility}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">How to Apply</p>
                      <p className="text-sm text-gray-700">{s.how}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 bg-white/60 rounded-xl p-3">
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-600">{s.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-800">
              <strong>Important:</strong> All scholarship amounts and eligibility criteria are subject to change each academic year.
              Please contact us at <strong>+91 91500 01234</strong> or{' '}
              <a href="mailto:info@globalmindsacademy.in" className="underline">info@globalmindsacademy.in</a>{' '}
              to confirm what is currently available before making enrolment decisions.
            </div>
          </div>
        </section>

        {/* How to apply */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-3xl">
            <h2 className="section-title text-center mb-3">How to Apply</h2>
            <p className="section-subtitle text-center mb-10">The process takes less than a day.</p>
            <div className="space-y-5">
              {steps.map((s) => (
                <div key={s.step} className="flex gap-5">
                  <div className="w-10 h-10 rounded-full bg-brand-600 text-white font-display font-bold flex items-center justify-center shrink-0 shadow-md">
                    {s.step}
                  </div>
                  <div className="pt-1.5">
                    <h3 className="font-display font-bold text-gray-900 mb-1">{s.title}</h3>
                    <p className="text-sm text-gray-600">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-3xl">
            <h2 className="section-title text-center mb-10">Common Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="card p-5">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-sm text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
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
