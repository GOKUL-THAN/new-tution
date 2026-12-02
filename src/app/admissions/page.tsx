import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Phone, Mail, GraduationCap, ClipboardList, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Admissions — Enrol at Global Minds Academy, Perumbakkam Chennai',
  description:
    'Enrol for JEE Main, JEE Advanced, and NEET UG preparation at Global Minds Academy, Perumbakkam Chennai.',
};

const steps = [
  {
    icon: ClipboardList,
    title: 'Submit an Enquiry',
    desc: "Fill the contact form or call +91 95974 37333. We respond within 2 hours on working days.",
  },
  {
    icon: Users,
    title: 'Free Counselling Session',
    desc: 'Discuss your target exam, goals, and the right preparation programme. No obligation.',
  },
  {
    icon: GraduationCap,
    title: 'Choose Your Programme',
    desc: 'Choose a preparation programme and learning format (online / offline / hybrid).',
  },
  {
    icon: CheckCircle2,
    title: 'Complete Enrolment',
    desc: 'Pay fees, get your login credentials, and access learning materials immediately.',
  },
];

const programmes = [
  { name: 'JEE Main & Advanced', format: 'Online & Offline', fees: 'From ₹5,000/month' },
  { name: 'NEET UG Preparation', format: 'Online & Offline', fees: 'From ₹5,000/month' },
];

export default function AdmissionsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="container-wide relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              Admissions &amp; Enrolment
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
              Admissions &amp; <span className="text-blue-600">Enrolment</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
              Simple, transparent, and student-first. JEE and NEET preparation in Perumbakkam, Chennai, since 2016.
            </p>
          </div>
        </section>

        {/* Enrolment Steps */}
        <section className="section-padding">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">How to Enrol</h2>
            <p className="section-subtitle text-center mb-6">Our admission process is quick and straightforward.</p>

            {/* Intake dates notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-10 text-center max-w-2xl mx-auto">
              <p className="text-sm text-amber-900">
                📅 New batches start every <strong>July (Academic Year)</strong> and <strong>January (Mid-Year)</strong>.
                Contact us in <strong>May–June</strong> or <strong>November–December</strong> to secure your seat early.
              </p>
            </div>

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

        {/* Programmes with fees */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Programmes &amp; Fees</h2>
            <p className="section-subtitle text-center mb-12">
              Indicative fees — contact us for exact pricing based on your programme and batch type.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {programmes.map((prog, i) => (
                <div key={i} className="card p-5 hover:border-brand-200 transition-colors">
                  <h3 className="font-semibold text-gray-900 text-sm mb-2">{prog.name}</h3>
                  <div className="flex flex-col gap-1">
                    <span className="badge bg-gray-100 text-gray-600 text-xs w-fit">{prog.format}</span>
                    <span className="text-xs font-bold text-emerald-600 mt-1">{prog.fees}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 text-center mt-5">
              * Fees are per student per month and vary by batch size and format. All prices include study material.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="section-title mb-3">Have Questions?</h2>
              <p className="section-subtitle mb-8">
                Our admissions team responds within 2 hours on working days.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <a href="tel:+919597437333" className="card p-5 flex items-center gap-3 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-500 mb-0.5">Phone / WhatsApp</div>
                    <div className="font-semibold text-gray-900 text-sm">+91 95974 37333</div>
                    <div className="text-xs text-gray-400">Mon–Sat, 8 AM – 8 PM</div>
                  </div>
                </a>
                <a href="mailto:globalminds.learn@gmail.com" className="card p-5 flex items-center gap-3 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-600" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-500 mb-0.5">Email</div>
                    <div className="font-semibold text-gray-900 text-sm">globalminds.learn@gmail.com</div>
                  </div>
                </a>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                  Send an Enquiry <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/register" className="btn-secondary inline-flex">
                  Student Account Information
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Documents Required */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-2xl mx-auto">
            <h2 className="section-title text-center mb-3">Documents Required at Enrolment</h2>
            <p className="section-subtitle text-center mb-8">Please bring originals and one photocopy of each when visiting the centre.</p>
            <div className="card p-6">
              <ul className="space-y-3">
                {[
                  { doc: 'Government-issued identity document', note: 'Any valid identity document is acceptable' },
                  { doc: '2 passport-size photographs', note: 'Recent, white background preferred' },
                  { doc: 'Parent / Guardian contact details', note: 'Mobile number and WhatsApp number for progress reports' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{item.doc}</p>
                      <p className="text-xs text-gray-500">{item.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-400 mt-5 border-t pt-4">
                All documents are used for verification only and are stored securely. We do not share student data with third parties.
              </p>
            </div>
          </div>
        </section>

        {/* Batch Start Dates */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="section-title text-center mb-3">Upcoming Batch Start Dates</h2>
            <p className="section-subtitle text-center mb-8">
              Contact us to confirm current batch availability and seat status before enquiring.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <thead>
                  <tr className="bg-brand-600 text-white">
                    <th className="text-left px-5 py-3.5 font-semibold">Batch Type</th>
                    <th className="text-left px-5 py-3.5 font-semibold">Start Period</th>
                    <th className="text-left px-5 py-3.5 font-semibold">Who Should Enrol</th>
                    <th className="text-left px-5 py-3.5 font-semibold">Enquiry Window</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { batch: 'JEE Preparation', start: 'June / July', who: 'JEE Main and Advanced aspirants', enquiry: 'May – June' },
                    { batch: 'NEET UG Preparation', start: 'June / July', who: 'NEET UG aspirants', enquiry: 'May – June' },
                    { batch: 'Focused Revision Batch', start: 'January / February', who: 'Candidates preparing for an upcoming attempt', enquiry: 'November – December' },
                    { batch: 'Repeat Candidate Batch', start: 'August', who: 'Candidates preparing for another attempt', enquiry: 'June – July' },
                  ].map((row, i) => (
                    <tr key={row.batch} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-5 py-3 font-semibold text-gray-900 text-sm">{row.batch}</td>
                      <td className="px-5 py-3 text-gray-700 text-sm">{row.start}</td>
                      <td className="px-5 py-3 text-gray-600 text-xs">{row.who}</td>
                      <td className="px-5 py-3 text-brand-600 font-semibold text-xs">{row.enquiry}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 text-center mt-3">
              * Dates are approximate and subject to change. Contact +91 95974 37333 to confirm current availability and register your interest early — batches fill quickly.
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}