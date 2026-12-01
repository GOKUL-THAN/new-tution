import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  ArrowRight, BookOpen, GraduationCap, CheckCircle2, Star,
  Clock, Users, Globe, Languages,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'School Tuition — Classes 6–12 All Boards',
  description:
    'School tuition for Classes 6–12 across CBSE, ICSE, TN State Board, IB, and IGCSE. Expert teachers, small batches, online and offline, taught in English and Tamil.',
};

const boards = ['CBSE', 'ICSE', 'ISC', 'TN State Board', 'TN Matriculation', 'IB', 'IGCSE'];

const boardDetails = [
  {
    name: 'CBSE',
    slug: 'cbse',
    fullName: 'Central Board of Secondary Education',
    who: 'Students in CBSE-affiliated schools; also ideal for JEE/NEET aspirants since CBSE syllabus aligns closely with entrance exam patterns.',
    classes: 'Classes 6–12',
    format: 'Online & Offline',
    fee: 'From ₹2,500/month',
    color: 'border-blue-400 bg-blue-50',
    badge: 'bg-blue-100 text-blue-800',
    highlights: ['Strictly NCERT-aligned', 'Board exam + JEE/NEET prep synergy', 'Hindi & English medium'],
  },
  {
    name: 'ICSE / ISC',
    slug: 'icse',
    fullName: 'Indian Certificate of Secondary Education (CISCE)',
    who: 'Students in CISCE-affiliated schools. ICSE (Class 10) and ISC (Class 12) are known for their detailed, analytical syllabi.',
    classes: 'Classes 6–12',
    format: 'Online & Offline',
    fee: 'From ₹2,800/month',
    color: 'border-emerald-400 bg-emerald-50',
    badge: 'bg-emerald-100 text-emerald-800',
    highlights: ['Detailed analytical syllabus', 'Strong Literature & Commerce coverage', 'ISC Class 11–12 specialisation'],
  },
  {
    name: 'TN State Board',
    slug: 'tn-state-board',
    fullName: 'Tamil Nadu Samacheer Kalvi (Uniform Education)',
    who: 'Students in Tamil Nadu government and aided schools. Samacheer Kalvi syllabus covers all major subjects in Tamil and English medium.',
    classes: 'Classes 6–12',
    format: 'Online & Offline',
    fee: 'From ₹2,000/month',
    color: 'border-teal-400 bg-teal-50',
    badge: 'bg-teal-100 text-teal-800',
    highlights: ['Taught in Tamil & English', 'Government school exam focus', 'Affordable fee structure'],
  },
  {
    name: 'TN Matriculation',
    slug: 'tn-matriculation',
    fullName: 'Tamil Nadu Matriculation Board',
    who: 'Students in private matriculation schools across Tamil Nadu (Classes 6–10). Follows a TN state-aligned syllabus.',
    classes: 'Classes 6–10',
    format: 'Online & Offline',
    fee: 'From ₹2,000/month',
    color: 'border-amber-400 bg-amber-50',
    badge: 'bg-amber-100 text-amber-800',
    highlights: ['Private school TN syllabus', 'Tamil & English medium', 'Class 10 board exam focus'],
  },
  {
    name: 'IB',
    slug: 'ib',
    fullName: 'International Baccalaureate',
    who: 'Students at IB World Schools. The IB PYP, MYP, and DP programmes require deep conceptual thinking across a wide range of subjects.',
    classes: 'Classes 6–12 (MYP & DP)',
    format: 'Online',
    fee: 'Contact for pricing',
    color: 'border-purple-400 bg-purple-50',
    badge: 'bg-purple-100 text-purple-800',
    highlights: ['Internal assessment guidance', 'Extended Essay & TOK support', 'International university pathway'],
  },
  {
    name: 'IGCSE',
    slug: 'igcse',
    fullName: 'International General Certificate of Secondary Education (Cambridge)',
    who: 'Students at Cambridge-affiliated schools. IGCSE covers Classes 9–10 with internationally recognised qualifications.',
    classes: 'Classes 6–12',
    format: 'Online',
    fee: 'Contact for pricing',
    color: 'border-sky-400 bg-sky-50',
    badge: 'bg-sky-100 text-sky-800',
    highlights: ['Cambridge international qualification', 'Coursework & exam preparation', 'A-Level & IB transition support'],
  },
];

const languageSubjects = [
  {
    name: 'Tamil',
    slug: 'tamil',
    icon: 'த',
    desc: 'Classical Tamil language, literature (Kamban, Bharathiyar), grammar (Ilakkanam), and board exam preparation for TN State Board & CBSE Tamil.',
    color: 'from-orange-400 to-amber-500',
  },
  {
    name: 'German',
    slug: 'german',
    icon: 'De',
    desc: 'German language for CBSE Classes 9–12. Covers A1–B1 levels, Deutsch für Freunde chapters, grammar, composition, and DSD exam pathway.',
    color: 'from-zinc-500 to-stone-600',
  },
  {
    name: 'French',
    slug: 'french',
    icon: 'Fr',
    desc: 'French language for CBSE Classes 9–12. En Route textbook, grammar, oral & written proficiency, and DELF A1–B1 certification pathway.',
    color: 'from-blue-500 to-rose-500',
  },
  {
    name: 'Japanese',
    slug: 'japanese',
    icon: '日',
    desc: 'Japanese for CBSE Classes 9–12. Hiragana, Katakana, basic Kanji, Nawa to Tomodachi syllabus, and JLPT N5/N4 preparation.',
    color: 'from-pink-500 to-fuchsia-600',
  },
];

const feesTable = [
  { board: 'CBSE',              classes: 'Classes 6–12', format: 'Online & Offline', fee: 'From ₹2,500/month' },
  { board: 'ICSE / ISC',        classes: 'Classes 6–12', format: 'Online & Offline', fee: 'From ₹2,800/month' },
  { board: 'TN State Board',    classes: 'Classes 6–12', format: 'Online & Offline', fee: 'From ₹2,000/month' },
  { board: 'TN Matriculation',  classes: 'Classes 6–10', format: 'Online & Offline', fee: 'From ₹2,000/month' },
  { board: 'IB',                classes: 'Classes 6–12', format: 'Online',           fee: 'Contact us' },
  { board: 'IGCSE',             classes: 'Classes 6–12', format: 'Online',           fee: 'Contact us' },
];

const features = [
  { icon: BookOpen, title: 'Clear Lessons', desc: 'Structured explanations and practice for each learner, board, and class level.' },
  { icon: Star, title: 'Experienced Teachers', desc: 'Subject specialists with 5+ years of classroom and board exam coaching experience.' },
  { icon: Clock, title: 'Flexible Scheduling', desc: 'Choose online live classes, recorded sessions, or offline batches in Perumbakkam.' },
  { icon: Users, title: 'Small Batches', desc: 'Maximum 15 students per batch — personalised attention guaranteed.' },
  { icon: GraduationCap, title: 'Board Exam Focus', desc: 'Dedicated revision drives, previous year papers, and mock exams before board exams.' },
  { icon: CheckCircle2, title: 'Progress Tracking', desc: 'Weekly assessments and detailed parent reports keep everyone aligned.' },
];

const classGroups = [
  {
    label: 'Middle School (6–8)',
    range: [6, 8],
    color: 'from-blue-400 to-indigo-500',
    subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi / Tamil'],
  },
  {
    label: 'Secondary (9–10)',
    range: [9, 10],
    color: 'from-violet-500 to-purple-600',
    subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Second Language (Tamil/Hindi/German/French/Japanese)'],
  },
  {
    label: 'Senior Secondary (11–12)',
    range: [11, 12],
    color: 'from-rose-500 to-orange-500',
    subjects: ['PCM — Physics, Chemistry, Maths (JEE pathway)', 'PCB — Physics, Chemistry, Biology (NEET pathway)', 'Commerce — Accountancy, Business Studies, Economics', 'Arts — History, Geography, Political Science, Economics'],
  },
];

export default function SchoolTuitionPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-6 shadow-xs">
                <BookOpen className="w-4 h-4 text-blue-600" />
                Classes 6–12 · All Boards
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
                School Tuition for <span className="text-blue-600">Every Class &amp; Board</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
                Expert tuition for Classes 6–12 across CBSE, ICSE, Tamil Nadu State Board, IB, and IGCSE.
                Live classes, doubt sessions, mock tests, and board exam preparation — taught in English and Tamil,
                from our centre in Perumbakkam, Chennai.
              </p>
              <div className="flex flex-wrap gap-2.5 mb-8">
                {boards.map((b) => (
                  <span key={b} className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-medium shadow-xs">
                    {b}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/register" className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-colors">
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors shadow-xs">
                  Talk to a Counsellor
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why GMA */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Why Choose Global Minds Academy</h2>
            <p className="section-subtitle text-center mb-12">Everything a student needs to excel — under one roof in Perumbakkam, Chennai.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <div key={i} className="card-hover p-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center mb-4">
                    <f.icon className="w-6 h-6 text-brand-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Board Details */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Education Boards We Cover</h2>
            <p className="section-subtitle text-center mb-12">
              Detailed tuition for every major board — customised study plans, board-aligned practice, and dedicated teachers.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {boardDetails.map((board) => (
                <div key={board.name} className={`rounded-2xl border-2 p-6 ${board.color}`}>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${board.badge}`}>{board.name}</span>
                      <h3 className="font-display font-bold text-gray-900 text-lg mt-2">{board.fullName}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">{board.who}</p>
                  <ul className="space-y-1.5 mb-5">
                    {board.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> {h}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-4 font-medium">
                    <span>📚 {board.classes}</span>
                    <span>💻 {board.format}</span>
                    <span className="text-brand-600 font-bold">💰 {board.fee}</span>
                  </div>
                  <Link
                    href={`/boards/${board.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    View {board.name} Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fees Comparison */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Fee Overview</h2>
            <p className="section-subtitle text-center mb-10">
              Starting fees by programme. Final fees depend on subjects and batch size. <Link href="/contact" className="text-brand-600 hover:underline">Contact us</Link> for a custom quote.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <thead>
                  <tr className="bg-brand-600 text-white">
                    <th className="text-left px-5 py-3.5 font-semibold">Board</th>
                    <th className="text-left px-5 py-3.5 font-semibold">Classes</th>
                    <th className="text-left px-5 py-3.5 font-semibold">Format</th>
                    <th className="text-left px-5 py-3.5 font-semibold">Starting Fee</th>
                    <th className="px-5 py-3.5"></th>
                  </tr>
                </thead>
                <tbody>
                  {feesTable.map((row, i) => (
                    <tr key={row.board} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-5 py-3.5 font-semibold text-gray-900">{row.board}</td>
                      <td className="px-5 py-3.5 text-gray-600">{row.classes}</td>
                      <td className="px-5 py-3.5 text-gray-600">{row.format}</td>
                      <td className="px-5 py-3.5 font-bold text-brand-600">{row.fee}</td>
                      <td className="px-5 py-3.5">
                        <Link href="/admissions" className="text-xs text-brand-600 hover:underline font-semibold">Enrol →</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-3 text-center">
              * Fees are indicative. Payment gateway charges, registration, and study material costs may apply separately. Contact us for the current fee schedule.
            </p>
          </div>
        </section>

        {/* Class Groups */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Pick Your Class Group</h2>
            <p className="section-subtitle text-center mb-12">Support tailored to each stage of learning.</p>
            <div className="grid md:grid-cols-3 gap-6">
              {classGroups.map((group) => (
                <div key={group.label} className="card p-6 sm:p-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${group.color} flex items-center justify-center mb-5 shadow-lg`}>
                    <GraduationCap className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{group.label}</h3>
                  <ul className="space-y-2 mb-5">
                    {group.subjects.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> {s}
                      </li>
                    ))}
                  </ul>
                  <Link href="/classes" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
                    Browse Classes {group.range[0]}–{group.range[1]} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Language Subjects */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <div className="flex items-center gap-3 mb-3 justify-center">
              <Languages className="w-6 h-6 text-brand-600" />
              <h2 className="section-title text-center">Language Subjects at GMA</h2>
            </div>
            <p className="section-subtitle text-center mb-12">
              Beyond core subjects — we offer structured language tuition for Tamil, German, French, and Japanese.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {languageSubjects.map((lang) => (
                <div key={lang.name} className="card-hover p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lang.color} flex items-center justify-center mb-4 text-white text-xl font-black shadow-lg`}>
                    {lang.icon}
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{lang.name}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">{lang.desc}</p>
                  <Link
                    href={`/subjects/${lang.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-brand-600">
          <div className="container-wide text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Globe className="w-8 h-8 text-blue-200" />
              <h2 className="text-3xl font-display font-bold text-white">Ready to Begin?</h2>
            </div>
            <p className="text-blue-100/80 mb-8 max-w-lg mx-auto">
              Join 500+ students from across Chennai who are learning smarter with Global Minds Academy.
              Call us at <a href="tel:+919150001234" className="text-white font-bold hover:underline">+91 91500 01234</a> or walk into our Perumbakkam centre.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/register" className="inline-flex items-center gap-2 bg-white text-brand-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 shadow-xl">
                Start Free <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10">
                Contact Us
              </Link>
              <Link href="/admissions" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10">
                Admissions Info
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
