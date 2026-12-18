import { T } from '@/components/site/SiteText';
import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FaqBlock from '@/components/seo/FaqBlock';
import { pageMetadata } from '@/lib/seo';
import { PAGE_FAQS } from '@/data/seo/pageFaqs';
import Link from 'next/link';
import { ArrowRight, Trophy, Star, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHero from '@/components/layout/PageHero';
import FaqSection from '@/components/layout/FaqSection';

export const metadata: Metadata = pageMetadata({
  title: "Olympiad Coaching in Chennai — IMO, NSO, IEO & HBCSE | Global Minds Academy",
  description: "Olympiad preparation in Perumbakkam, Chennai: IMO, NSO, IEO and HBCSE pathway. Problem-solving beyond the textbook, mock olympiad tests and weakness analysis.",
  path: '/olympiads',
});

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
        <PageHero
          crumbs={[{"label":"Home","href":"/"},{"label":"Olympiads"}]}
          badge="National & International Olympiads"
          icon="trophy"
          title="Olympiad preparation"
          text="Build subject depth, mathematical reasoning and scientific problem-solving through competition-specific study pathways."
          actions={[{"label":"Ask about availability","href":"/contact","accent":true},{"label":"Explore admissions","href":"/admissions"}]}
        />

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
        <FaqSection
          title="Olympiad FAQs"
          items={[{"q":"What is the difference between SOF and HBCSE Olympiads?","a":"SOF programmes such as IMO and NSO are separate competition programmes, while HBCSE coordinates stages for several national science and mathematics Olympiad selections in India. Check the organiser’s current eligibility and schedule."},{"q":"Are Olympiad preparation programmes offered by the academy?","a":"Olympiad availability should be confirmed directly. The academy can discuss information and subject preparation only for programmes it currently offers."},{"q":"How should students prepare?","a":"Build syllabus concepts first, practise logical reasoning and unfamiliar problem types, review solutions and repeat weaker topics."},{"q":"Can I assume that qualifying leads to international representation?","a":"No. International selection depends on the specific Olympiad organiser and current selection stages."}]}
        />
      </main>
      <FaqBlock faqs={PAGE_FAQS["olympiads"]} />
      <Footer />
    </>
  );
}
