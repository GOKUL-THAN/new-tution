import { T } from '@/components/site/SiteText';
import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight, Trophy, Star, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Olympiad Preparation — IMO, NSO, IEO & HBCSE',
  description:
    'Prepare for national and international Olympiads — IMO, NSO, IEO, HBCSE Olympiads, and more. Build problem-solving skills beyond the classroom.',
};

const olympiads = [
  {
    name: 'IMO',
    fullName: 'International Mathematics Olympiad',
    org: 'SOF',
    desc: 'A widely participated mathematics competition conducted by the Science Olympiad Foundation.',
    color: 'from-blue-500 to-indigo-600',
    subjects: ['Mathematics'],
  },
  {
    name: 'NSO',
    fullName: 'National Science Olympiad',
    org: 'SOF',
    desc: 'Encourages scientific thinking and concept application in Physics, Chemistry, and Biology.',
    color: 'from-emerald-500 to-cyan-600',
    subjects: ['Science'],
  },
  {
    name: 'IEO',
    fullName: 'International English Olympiad',
    org: 'SOF',
    desc: 'Builds English language proficiency and communication skills through competition.',
    color: 'from-sky-500 to-blue-600',
    subjects: ['English'],
  },
  {
    name: 'HBCSE Olympiads',
    fullName: 'Homi Bhabha Centre for Science Education',
    org: 'HBCSE / DAE',
    desc: 'India\'s national Olympiad programme covering Mathematics, Physics, Chemistry, Biology, Astronomy, and Junior Science. Qualifying students represent India internationally.',
    color: 'from-violet-500 to-purple-600',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Astronomy', 'Junior Science'],
  },
];

const features = [
  { icon: Star, title: 'Concept Depth', desc: 'Go beyond textbooks with advanced problem sets and worked examples.' },
  { icon: Trophy, title: 'Mock Olympiad Tests', desc: 'Timed practice tests mirroring the actual Olympiad format.' },
  { icon: BookOpen, title: 'Curated Study Material', desc: 'Topic-wise notes and formula sheets for each competition.' },
  { icon: CheckCircle2, title: 'Weakness Analysis', desc: 'Identify gaps and focus on the topics that need the most attention.' },
];

export default function OlympiadsPage() {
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
                <T>National &amp; International Olympiads</T>
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
                <T>Olympiad</T>{' '}<span className="text-blue-600"><T>Preparation</T></span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
                <T>Build deep problem-solving skills through mathematics, science, and language competitions.
                Prepare for IMO, NSO, IEO, and HBCSE Olympiads.</T>
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/register" className="btn-highlight inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-colors">
                  <T>Start Preparation</T>{' '}<ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/admissions" className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-slate-50 shadow-xs transition-colors">
                  <T>Explore Admissions</T>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3"><T>Our Olympiad Offering</T></h2>
            <p className="section-subtitle text-center mb-12"><T>From Foundation to National Level.</T></p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, i) => (
                <div key={i} className="card-hover p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center mx-auto mb-4">
                    <f.icon className="w-6 h-6 text-brand-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2"><T>{f.title}</T></h3>
                  <p className="text-sm text-gray-500"><T>{f.desc}</T></p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Olympiads */}
        <section className="section-padding">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3"><T>Olympiads We Cover</T></h2>
            <p className="section-subtitle text-center mb-12"><T>Information sourced from official organising bodies.</T></p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {olympiads.map((o) => (
                <div key={o.name} className="card p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${o.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Trophy className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-gray-900 mb-1"><T>{o.name}</T></h3>
                  <p className="text-xs text-gray-500 mb-1"><T>{o.fullName}</T></p>
                  <p className="text-xs text-brand-600 font-medium mb-3"><T>{o.org}</T></p>
                  <p className="text-sm text-gray-600 mb-4"><T>{o.desc}</T></p>
                  <div className="flex flex-wrap gap-2">
                    {o.subjects.map((s) => (
                      <span key={s} className="badge bg-gray-100 text-gray-600 text-xs"><T>{s}</T></span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <div className="mt-12 bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-800 text-sm mb-1"><T>Disclaimer</T></h3>
                <p className="text-xs text-amber-700 leading-relaxed">
                  <T>Global Minds Academy is an independent education platform and is not affiliated with, endorsed by, or
                  associated with SOF, HBCSE, NCERT, DST, IISc, or any Olympiad organising body. Dates, eligibility,
                  and formats are provided for informational purposes only. Always verify the latest details from the
                  official organiser&apos;s website.</T>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
