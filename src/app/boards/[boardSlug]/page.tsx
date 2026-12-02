import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { EDUCATION_BOARDS, getBoardBySlug } from '@/data/education';
import { ArrowRight, ExternalLink, CheckCircle2, BookOpen, Users, Clock, GraduationCap, Phone, Star, Zap } from 'lucide-react';

interface PageProps {
  params: Promise<{ boardSlug: string }>;
}

export function generateStaticParams() {
  return [...EDUCATION_BOARDS.map(({ slug }) => ({ boardSlug: slug })), { boardSlug: 'isc' }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { boardSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  if (!board) return { title: 'Board Not Found' };
  return {
    title: `${board.menuName} Tuition — Classes ${board.classes[0]}–${board.classes[board.classes.length - 1]} | Global Minds Academy`,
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
      'Bilingual teaching — English and Tamil',
    ],
    highlights: ['NCERT strictly followed', 'JEE/NEET exam synergy', 'Class 10 & 12 board focus', 'Bilingual English & Tamil'],
    feeRange: 'From ₹2,500/month',
    keyExams: ['CBSE Class 10 Board', 'CBSE Class 12 Board', 'JEE Main', 'JEE Advanced', 'NEET UG'],
    whyChoose: [
      'Teachers with 8–12 years of CBSE coaching experience',
      'Maximum 15 students per batch for personalised attention',
      'Monthly progress reports sent to parents',
      '1:1 doubt sessions 6 days a week',
      'Recorded classes available for revision',
    ],
    color: 'bg-blue-600',
    gradient: 'from-blue-600 to-indigo-700',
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
      'Bilingual teaching — English and Tamil',
    ],
    color: 'bg-emerald-700',
    gradient: 'from-emerald-600 to-teal-700',
  },
  'tn-state-board': {
    tagline: 'Tamil Nadu Samacheer Kalvi — expert tuition in Tamil and English from Perumbakkam',
    who: 'Students at Tamil Nadu government and aided schools following the Samacheer Kalvi syllabus. Available in both Tamil and English medium. Most affordable programme at GMA.',
    gmaOffer: [
      'Complete Samacheer Kalvi tuition for Classes 6–12 — all subjects',
      'Tamil medium and English medium teaching available',
      'Class 10 SSLC board exam preparation (Mar–Apr)',
      'Class 12 HSC board exam preparation (Mar–Apr)',
      'Group-based subject coaching for Classes 11–12 (Maths, Biology, Commerce groups)',
      'Previous year SSLC and HSC papers with full solutions',
      'NEET UG preparation integrated with Class 11–12 Biology group students',
    ],
    highlights: ['Tamil & English medium', 'SSLC and HSC board focus', 'Most affordable fees', 'NEET integration for Bio group'],
    feeRange: 'From ₹2,000/month',
    keyExams: ['TN SSLC (Class 10)', 'TN HSC (Class 12)', 'NEET UG', 'TNEA Engineering Counselling'],
    whyChoose: [
      'Teachers fluent in Tamil — full Tamil-medium classes available',
      'Samacheer Kalvi specialist teachers with 7+ years of experience',
      'Most affordable fee structure — from ₹2,000/month',
      'Located in Perumbakkam — accessible to OMR, Medavakkam, Sholinganallur students',
      'NEET UG integrated coaching for Biology group students',
    ],
    color: 'bg-teal-700',
    gradient: 'from-teal-600 to-cyan-700',
  },
  'tn-matriculation': {
    tagline: 'Tamil Nadu Matriculation Board — Classes 6 to 10, bilingual tuition',
    who: 'Students at private matriculation schools in Tamil Nadu following the Matriculation Board syllabus for Classes 6–10.',
    gmaOffer: [
      'Full Matriculation syllabus tuition for Classes 6–10',
      'Tamil and English medium teaching available',
      'Class 10 Matriculation board exam preparation',
      'Mathematics and Science intensive batches for Classes 9–10',
      'Previous year Matriculation papers with full solutions',
      'Weekly chapter tests aligned to the Matriculation exam pattern',
    ],
    highlights: ['Classes 6–10 coverage', 'Tamil & English medium', 'Class 10 board focus', 'Affordable fees'],
    feeRange: 'From ₹2,000/month',
    keyExams: ['TN Matriculation Class 10 Board', 'TN SSLC (for students continuing to State Board)'],
    whyChoose: [
      'Tamil-medium classes available for all subjects',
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
    color: 'bg-violet-700',
    gradient: 'from-violet-600 to-purple-700',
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
    color: 'bg-sky-700',
    gradient: 'from-sky-600 to-blue-700',
  },
};

export default async function BoardDetailPage({ params }: PageProps) {
  const { boardSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  if (!board) notFound();

  const details = BOARD_DETAILS[board.slug] ?? BOARD_DETAILS['cbse'];
  const classRange = `Classes ${board.classes[0]}–${board.classes[board.classes.length - 1]}`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className={`bg-gradient-to-b ${details.gradient} pt-32 pb-16 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
          <div className="container-wide relative z-10 max-w-5xl">
            <Link href="/school-tuition" className="inline-flex items-center gap-1 text-white/70 text-sm mb-6 hover:text-white font-medium transition-colors">
              ← School Tuition
            </Link>
            <div className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-4">{board.curriculum} · {classRange}</div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white mb-4 tracking-tight">{board.menuName}</h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed mb-6">{details.tagline}</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {details.highlights.map((h) => (
                <span key={h} className="px-3 py-1.5 rounded-full bg-white/20 text-white text-xs font-semibold">{h}</span>
              ))}
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Classes', value: classRange },
                { label: 'Starting Fee', value: details.feeRange },
                { label: 'Batch Size', value: 'Max 15 students' },
              ].map((s) => (
                <div key={s.label} className="bg-white/15 rounded-xl px-4 py-3">
                  <p className="text-white/60 text-xs">{s.label}</p>
                  <p className="text-white font-bold">{s.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-slate-900 px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-50 shadow-lg">
                Free Counselling <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/admissions" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10">
                Admissions & Fees
              </Link>
              <a href={board.officialWebsite} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10">
                Official Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Who is this for */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">Who is {board.menuName} tuition for?</h2>
                <p className="text-slate-600 leading-relaxed mb-6">{details.who}</p>
                <h3 className="font-display font-bold text-slate-900 mb-3">Key Exams</h3>
                <div className="flex flex-wrap gap-2">
                  {details.keyExams.map((exam) => (
                    <span key={exam} className="px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">{exam}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 mb-4">Why choose GMA for {board.menuName}?</h3>
                <ul className="space-y-3">
                  {details.whyChoose.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700">{item}</span>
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
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-3">What GMA Offers for {board.menuName}</h2>
            <p className="text-slate-500 text-sm mb-8">Everything included in your {board.menuName} tuition at Global Minds Academy.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {details.gmaOffer.map((item) => (
                <div key={item} className="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-4 shadow-xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About the Board */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-5xl">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-3">About {board.fullName}</h2>
            <p className="text-slate-600 leading-relaxed max-w-3xl mb-6">{board.description}</p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 max-w-3xl space-y-1.5">
              <p className="text-sm text-amber-800"><strong>Important:</strong> {board.classNote}</p>
              <p className="text-xs text-amber-700">
                <strong>Source Verification (Academic Year 2026-27 · Verified 2026-12-02):</strong> Curriculum outline cross-checked with{' '}
                <a href={board.officialWebsite} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                  {board.fullName}
                </a>
                . Primary Classes 1–5 support or school-specific electives are subject to confirmation during admission counselling.
              </p>
            </div>
          </div>
        </section>

        {/* Curriculum Stages */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-5xl">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">Curriculum Overview</h2>
            <p className="text-slate-500 text-sm mb-8">General syllabus structure. Confirm exact subjects with your school. GMA covers all stages listed below.</p>
            <div className="grid gap-5 lg:grid-cols-3">
              {Object.values(board.stages).map((stage) => (
                <article key={stage.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md transition-shadow">
                  <div className={`w-10 h-10 rounded-xl ${details.color} flex items-center justify-center mb-4`}>
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900">{stage.label}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600">{stage.description}</p>
                  <ul className="space-y-1.5 text-sm text-slate-700 mb-4">
                    {stage.subjects.map((subject) => (
                      <li key={subject} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                        {subject}
                      </li>
                    ))}
                  </ul>
                  {stage.streams && (
                    <div className="space-y-3 border-t border-slate-100 pt-4">
                      {stage.streams.map((stream) => (
                        <div key={stream.name}>
                          <h4 className="text-xs font-bold text-slate-800 mb-1 uppercase tracking-wide">{stream.name}</h4>
                          <p className="text-xs text-slate-500">{stream.subjects.join(' · ')}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Class Grid */}
        <section className="section-padding bg-white" id="classes">
          <div className="container-wide max-w-5xl">
            <h2 className="mb-3 text-2xl font-bold text-slate-900">Classes Available — {board.menuName}</h2>
            <p className="mb-7 text-sm text-slate-600">Select a class to view subjects, streams, and board-specific curriculum details for that year.</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {board.classes.map((classNumber) => (
                <Link
                  key={classNumber}
                  href={`/boards/${board.slug}/class-${classNumber}`}
                  className={`rounded-xl border-2 border-slate-200 p-5 text-center transition hover:border-brand-500 hover:shadow-md group`}
                >
                  <span className="block text-xs font-semibold uppercase text-slate-400 group-hover:text-brand-500">Class</span>
                  <span className="mt-1 block text-2xl font-black text-slate-800 group-hover:text-brand-700">{classNumber}</span>
                  <span className="block text-[10px] text-slate-400 mt-1">
                    {classNumber <= 8 ? 'Middle' : classNumber <= 10 ? 'Secondary' : 'Senior'}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Batch Info strip */}
        <section className="bg-gray-50 border-y border-gray-100 py-8">
          <div className="container-wide max-w-5xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { icon: Users, label: 'Batch Size', value: 'Max 15 students' },
                { icon: Clock, label: 'Timings', value: 'Morning, Evening & Weekend' },
                { icon: GraduationCap, label: 'Medium', value: 'English & Tamil' },
                { icon: Zap, label: 'Format', value: 'Offline + Online' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${details.color} flex items-center justify-center shrink-0`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="font-bold text-gray-900 text-sm">{item.value}</p>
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
                Start {board.menuName} Tuition at GMA
              </h2>
              <p className="text-white/80 mb-6 max-w-lg mx-auto">
                Call us at <a href="tel:+919597437333" className="text-white font-bold hover:underline">+91 95974 37333</a> to book a free demo class or fill the enquiry form.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 shadow-xl">
                  Free Counselling <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="tel:+919597437333" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10">
                  <Phone className="w-4 h-4" /> +91 95974 37333
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}