import { T } from '@/components/site/SiteText';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BoardClassesClient from '@/components/boards/BoardClassesClient';
import { EDUCATION_BOARDS, getBoardBySlug } from '@/data/education';
import { ArrowRight, ExternalLink, CheckCircle2, BookOpen, Users, Clock, GraduationCap, Phone, Star, Zap } from 'lucide-react';
import { PhoneLink, PhoneText } from '@/components/site/SiteContact';

interface PageProps {
  params: Promise<{ boardSlug: string }>;
  searchParams?: Promise<{ class?: string | string[] }>;
}

export function generateStaticParams() {
  return EDUCATION_BOARDS.map(({ slug }) => ({ boardSlug: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { boardSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  if (!board) return { title: 'Board Not Found' };
  return {
    title: `${board.menuName} Tuition — Classes ${board.classes[0]}–${board.classes[board.classes.length - 1]}`,
    description: `${board.menuName} tuition at Global Minds Academy, Perumbakkam Chennai. Expert teachers, small batches, online and offline. Classes ${board.classes[0]}–${board.classes[board.classes.length - 1]}.`,
  };
}

// Board-specific brochure data
const BOARD_DETAILS: Record<string, {
  tagline: string;
  who: string;
  gmaOffer: string[];
  highlights: string[];
  feeRange: string;
  keyExams: string[];
  whyChoose: string[];
  color: string;
  gradient: string;
}> = {
  cbse: {
    tagline: 'India\'s most followed national curriculum — now with expert tuition in Perumbakkam',
    who: 'Students at CBSE-affiliated schools across Chennai. Ideal for JEE and NEET aspirants since CBSE syllabus aligns directly with entrance exam patterns.',
    gmaOffer: [
      'Complete NCERT-aligned tuition for every subject, every chapter',
      'Chapter-wise practice problems and DPPs after every class',
      'Weekly tests in CBSE board-exam format with marking scheme',
      'Class 10 CBSE board exam preparation (Feb–Mar)',
      'Class 12 CBSE board exam preparation + JEE/NEET synergy',
      'Previous year papers (last 5 years) with full solutions',
    ],
    highlights: ['NCERT strictly followed', 'JEE/NEET exam synergy', 'Class 10 & 12 board focus'],
    feeRange: 'From ₹2,500/month',
    keyExams: ['CBSE Class 10 Board', 'CBSE Class 12 Board', 'JEE Main', 'JEE Advanced', 'NEET UG'],
    whyChoose: [
      'Teachers with 8–12 years of CBSE coaching experience',
      'Maximum 15 students per batch for personalised attention',
      'Monthly progress reports sent to parents',
      '1:1 doubt sessions 6 days a week',
      'Recorded classes available for revision',
    ],
    color: 'bg-brand-700',
    gradient: 'from-brand-800 via-brand-700 to-brand-600',
  },
  icse: {
    tagline: 'Detailed, analytical CISCE syllabus — expert support for ICSE and ISC students',
    who: 'Students at CISCE-affiliated schools. ICSE (Class 10) and ISC (Class 12) are known for their rigorous, analytical syllabi with detailed subject coverage.',
    gmaOffer: [
      'Complete ICSE tuition for Classes 6–10 — all core and elective subjects',
      'ISC tuition for Classes 11–12 (Science, Commerce, Humanities)',
      'Literature and language skills for English Language and Literature papers',
      'Class 10 ICSE board exam preparation (Feb–Mar)',
      'Class 12 ISC board exam preparation',
      'Internal assessment guidance (practical and project work)',
      'Previous year ICSE and ISC papers with full solutions',
    ],
    highlights: ['ICSE Class 10 focus', 'ISC Class 11–12 coverage', 'English Literature expertise', 'Internal assessments covered'],
    feeRange: 'From ₹2,800/month',
    keyExams: ['ICSE Class 10 Board', 'ISC Class 12 Board', 'CUET UG', 'JEE Main'],
    whyChoose: [
      'Subject specialists for ICSE English Language and Literature',
      'Internal assessment and project guidance',
      'Small batches — maximum 15 students',
      'Detailed feedback on writing and analytical questions',
    ],
    color: 'bg-emerald-700',
    gradient: 'from-emerald-600 to-teal-700',
  },
  'tn-state-board': {
    tagline: 'Tamil Nadu Samacheer Kalvi — expert tuition from Perumbakkam',
    who: 'Students at Tamil Nadu government and aided schools following the Samacheer Kalvi syllabus. Most affordable programme at GMA.',
    gmaOffer: [
      'Complete Samacheer Kalvi tuition for Classes 6–12 — all subjects',
      'Class 10 SSLC board exam preparation (Mar–Apr)',
      'Class 12 HSC board exam preparation (Mar–Apr)',
      'Group-based subject coaching for Classes 11–12 (Maths, Biology, Commerce groups)',
      'Previous year SSLC and HSC papers with full solutions',
      'NEET UG preparation integrated with Class 11–12 Biology group students',
    ],
    highlights: ['SSLC and HSC board focus', 'Most affordable fees', 'NEET integration for Bio group'],
    feeRange: 'From ₹2,000/month',
    keyExams: ['TN SSLC (Class 10)', 'TN HSC (Class 12)', 'NEET UG', 'TNEA Engineering Counselling'],
    whyChoose: [
      'Samacheer Kalvi specialist teachers with 7+ years of experience',
      'Most affordable fee structure — from ₹2,000/month',
      'Located in Perumbakkam — accessible to OMR, Medavakkam, Sholinganallur students',
      'NEET UG integrated coaching for Biology group students',
    ],
    color: 'bg-teal-700',
    gradient: 'from-teal-600 to-cyan-700',
  },
  'tn-matriculation': {
    tagline: 'Tamil Nadu Matriculation Board — Classes 6 to 10',
    who: 'Students at private matriculation schools in Tamil Nadu following the Matriculation Board syllabus for Classes 6–10.',
    gmaOffer: [
      'Full Matriculation syllabus tuition for Classes 6–10',
      'Class 10 Matriculation board exam preparation',
      'Mathematics and Science intensive batches for Classes 9–10',
      'Previous year Matriculation papers with full solutions',
      'Weekly chapter tests aligned to the Matriculation exam pattern',
    ],
    highlights: ['Classes 6–10 coverage', 'Class 10 board focus', 'Affordable fees'],
    feeRange: 'From ₹2,000/month',
    keyExams: ['TN Matriculation Class 10 Board', 'TN SSLC (for students continuing to State Board)'],
    whyChoose: [
      'Experienced teachers with Matriculation syllabus expertise',
      'Most affordable fee structure — from ₹2,000/month',
      'Smooth transition guidance to Class 11 State Board programmes',
      'Small batches with personalised attention',
    ],
    color: 'bg-amber-600',
    gradient: 'from-amber-500 to-orange-600',
  },
  ib: {
    tagline: 'International Baccalaureate MYP and Diploma — expert individual coaching in Chennai',
    who: 'Students at IB World Schools in Chennai — MYP (Classes 6–10) and Diploma Programme (Classes 11–12). IB tuition is delivered online to accommodate student schedules.',
    gmaOffer: [
      'MYP subject support for Sciences, Mathematics, Language Acquisition, and Humanities',
      'DP subject coaching — Physics, Chemistry, Biology, Mathematics AA/AI, Economics',
      'Internal Assessment (IA) guidance and structuring',
      'Extended Essay (EE) planning, research guidance, and draft review',
      'Theory of Knowledge (TOK) essay and exhibition support',
      'IB examination preparation and past paper practice',
      'CAS portfolio planning guidance',
    ],
    highlights: ['MYP and DP coverage', 'IA and EE guidance', 'TOK support', 'Online delivery'],
    feeRange: 'Contact for pricing',
    keyExams: ['IB Diploma Examinations (May series)', 'University admission worldwide'],
    whyChoose: [
      'Understanding of IB assessment criteria and command terms',
      'Personalised 1:1 and small-group sessions online',
      'Guidance on IA structure for Sciences and Extended Essay',
      'Flexible scheduling to fit IB school timetables',
      'Experience with students applying to US, UK, and global universities',
    ],
    color: 'bg-brand-700',
    gradient: 'from-brand-800 via-brand-700 to-brand-600',
  },
  igcse: {
    tagline: 'Cambridge IGCSE and A Level — structured expert coaching online and offline',
    who: 'Students at Cambridge International schools in Chennai. IGCSE (Classes 9–10) and A Level (Classes 11–12) preparation online. Lower Secondary support available.',
    gmaOffer: [
      'IGCSE subject coaching — Mathematics, Physics, Chemistry, Biology, English',
      'Cambridge Lower Secondary support (Classes 6–8)',
      'Cambridge A Level subject coaching for Science and Commerce streams',
      'Cambridge examination technique and past paper strategy',
      'Coursework and project guidance for applicable IGCSE subjects',
      'Cambridge past paper practice (5+ years) with examiner report insights',
      'University application subject guidance for UK/global admissions',
    ],
    highlights: ['IGCSE Maths, Sciences, English', 'A Level coaching available', 'Past paper exam technique', 'Online delivery'],
    feeRange: 'Contact for pricing',
    keyExams: ['Cambridge IGCSE Examinations', 'Cambridge A Level', 'SAT / ACT (US university pathway)', 'UK University admissions'],
    whyChoose: [
      'Familiarity with Cambridge mark schemes and examiner expectations',
      'Past paper analysis using Cambridge examiner reports',
      '1:1 and small-group sessions with flexible online scheduling',
      'Subject specialists for IGCSE Sciences and Mathematics',
      'Guidance on Cambridge coursework and portfolio components',
    ],
    color: 'bg-brand-700',
    gradient: 'from-brand-800 via-brand-700 to-brand-600',
  },
};

export default async function BoardDetailPage({ params, searchParams }: PageProps) {
  const { boardSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  if (!board) notFound();
  const query = await searchParams;
  const classQuery = Array.isArray(query?.class) ? query.class[0] : query?.class;
  const requestedClass = classQuery && /^\d+$/.test(classQuery) ? Number(classQuery) : undefined;
  const initialSelectedClass =
    requestedClass && board.classes.includes(requestedClass) ? requestedClass : undefined;

  const details = BOARD_DETAILS[board.slug] ?? BOARD_DETAILS['cbse'];
  const classRange = `Classes ${board.classes[0]}–${board.classes[board.classes.length - 1]}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className={`relative overflow-hidden bg-gradient-to-br ${details.gradient} pt-32 pb-16`}>
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-brand-300/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/5" />
          <div className="container-wide relative z-10 max-w-5xl">
            <Link href="/school-tuition" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <T>← School Tuition</T>
            </Link>
            <div className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm"><T>{board.curriculum}</T> · <T>{classRange}</T></div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white mb-4 tracking-tight"><T>{board.menuName}</T></h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed mb-6"><T>{details.tagline}</T></p>
            <div className="flex flex-wrap gap-2 mb-8">
              {details.highlights.map((h) => (
                <span key={h} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"><T>{h}</T></span>
              ))}
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Classes', value: classRange },
                { label: 'Starting Fee', value: details.feeRange },
                { label: 'Batch Size', value: 'Max 15 students' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <p className="text-white/60 text-xs"><T>{s.label}</T></p>
                  <p className="text-white font-bold"><T>{s.value}</T></p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-slate-900 px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-50 shadow-lg">
                <T>Free Counselling</T>{' '}<ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/admissions" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10">
                <T>Admissions & Fees</T>
              </Link>
              <a href={board.officialWebsite} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10">
                <T>Official Website</T>{' '}<ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Who is this for */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-4"><T>Who is</T>{' '}<T>{board.menuName}</T>{' '}<T>tuition for?</T></h2>
                <p className="text-slate-600 leading-relaxed mb-6"><T>{details.who}</T></p>
                <h3 className="font-display font-bold text-slate-900 mb-3"><T>Key Exams</T></h3>
                <div className="flex flex-wrap gap-2">
                  {details.keyExams.map((exam) => (
                    <span key={exam} className="px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold"><T>{exam}</T></span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 mb-4"><T>Why choose GMA for</T>{' '}<T>{board.menuName}</T>?</h3>
                <ul className="space-y-3">
                  {details.whyChoose.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700"><T>{item}</T></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* What GMA Offers */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-5xl">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-3"><T>What GMA Offers for</T>{' '}<T>{board.menuName}</T></h2>
            <p className="text-slate-500 text-sm mb-8"><T>Everything included in your</T>{' '}<T>{board.menuName}</T>{' '}<T>tuition at Global Minds Academy.</T></p>
            <div className="grid sm:grid-cols-2 gap-4">
              {details.gmaOffer.map((item) => (
                <div key={item} className="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-4 shadow-xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700"><T>{item}</T></span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About the Board */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-5xl">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-3"><T>About</T>{' '}<T>{board.fullName}</T></h2>
            <p className="text-slate-600 leading-relaxed max-w-3xl mb-6"><T>{board.description}</T></p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 max-w-3xl space-y-1.5">
              <p className="text-sm text-amber-800"><strong><T>Important:</T></strong> <T>{board.classNote}</T></p>
              <p className="text-xs text-amber-700">
                <strong><T>Source Verification (Academic Year 2026-27 · Verified 2026-12-02):</T></strong>{' '}<T>Curriculum outline cross-checked with</T>{' '}
                <a href={board.officialWebsite} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                  <T>{board.fullName}</T>
                </a>
                <T>. Primary Classes 1–5 support or school-specific electives are subject to confirmation during admission counselling.</T>
              </p>
            </div>
          </div>
        </section>

        {/* Curriculum Stages */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-5xl">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-2"><T>Curriculum Overview</T></h2>
            <p className="text-slate-500 text-sm mb-8"><T>General syllabus structure. Confirm exact subjects with your school. GMA covers all stages listed below.</T></p>
            <div className="grid gap-5 lg:grid-cols-3">
              {Object.values(board.stages).map((stage) => (
                <article key={stage.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md transition-shadow">
                  <div className={`w-10 h-10 rounded-xl ${details.color} flex items-center justify-center mb-4`}>
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900"><T>{stage.label}</T></h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600"><T>{stage.description}</T></p>
                  <ul className="space-y-1.5 text-sm text-slate-700 mb-4">
                    {stage.subjects.map((subject) => (
                      <li key={subject} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                        <T>{subject}</T>
                      </li>
                    ))}
                  </ul>
                  {stage.streams && (
                    <div className="space-y-3 border-t border-slate-100 pt-4">
                      {stage.streams.map((stream) => (
                        <div key={stream.name}>
                          <h4 className="text-xs font-bold text-slate-800 mb-1 uppercase tracking-wide"><T>{stream.name}</T></h4>
                          <p className="text-xs text-slate-500"><T>{stream.subjects.join(' · ')}</T></p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <BoardClassesClient
          board={board}
          initialSelectedClass={initialSelectedClass}
        />

        {/* Batch Info strip */}
        <section className="bg-gray-50 border-y border-gray-100 py-8">
          <div className="container-wide max-w-5xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { icon: Users, label: 'Batch Size', value: 'Max 15 students' },
                { icon: Clock, label: 'Timings', value: 'Morning, Evening & Weekend' },
                { icon: Zap, label: 'Format', value: 'Offline + Online' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${details.color} flex items-center justify-center shrink-0`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500"><T>{item.label}</T></p>
                    <p className="font-bold text-gray-900 text-sm"><T>{item.value}</T></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-wide max-w-5xl">
            <div className={`bg-gradient-to-r ${details.gradient} rounded-3xl p-8 sm:p-12 text-center`}>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">
                <T>Start</T>{' '}<T>{board.menuName}</T>{' '}<T>Tuition at GMA</T>
              </h2>
              <p className="text-white/80 mb-6 max-w-lg mx-auto">
                <T>Call us at</T>{' '}<PhoneLink className="text-white font-bold hover:underline"><PhoneText /></PhoneLink>{' '}<T>to book a free demo class or fill the enquiry form.</T>
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 shadow-xl">
                  <T>Free Counselling</T>{' '}<ArrowRight className="w-4 h-4" />
                </Link>
                <PhoneLink className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10">
                  <Phone className="w-4 h-4" /> <PhoneText />
                </PhoneLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}