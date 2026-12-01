import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EmptyState from '@/components/ui/EmptyState';
import { ArrowLeft, ArrowRight, GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react';
import { getAllEducationBoards } from '@/data/education';

interface PageProps { params: Promise<{ classSlug: string }>; }

function parseClassNumber(slug: string): number | null {
  const match = slug.match(/^class-(\d+)$/);
  if (!match) return null;
  const n = Number(match[1]);
  return n >= 6 && n <= 12 ? n : null;
}


const CLASS_SUBJECTS: Record<number, { stream: string; subjects: string[] }[]> = {
  6: [{ stream: 'All Streams', subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi / Tamil (Second Language)', 'Environmental Science'] }],
  7: [{ stream: 'All Streams', subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi / Tamil (Second Language)', 'Environmental Science'] }],
  8: [{ stream: 'All Streams', subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi / Tamil (Second Language)'] }],
  9: [{ stream: 'All Streams', subjects: ['Mathematics', 'Science (Physics, Chemistry, Biology)', 'Social Science', 'English', 'Second Language (Hindi / Tamil / German / French / Japanese)'] }],
  10: [{ stream: 'All Streams (Board Exam Year)', subjects: ['Mathematics', 'Science', 'Social Science', 'English Language & Literature', 'Second Language (Hindi / Tamil / German / French / Japanese)', 'Information Technology (optional)'] }],
  11: [
    { stream: 'Science — PCM (JEE Pathway)', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English (Core)', 'Computer Science / Physical Education (optional)'] },
    { stream: 'Science — PCB (NEET Pathway)', subjects: ['Physics', 'Chemistry', 'Biology', 'English (Core)', 'Physical Education (optional)'] },
    { stream: 'Commerce', subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics / Informatics Practices', 'English (Core)'] },
    { stream: 'Arts / Humanities', subjects: ['History', 'Geography', 'Political Science', 'Economics', 'English (Core)', 'Psychology / Sociology (optional)'] },
  ],
  12: [
    { stream: 'Science — PCM (JEE Pathway)', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English (Core)', 'Computer Science / Physical Education (optional)'] },
    { stream: 'Science — PCB (NEET Pathway)', subjects: ['Physics', 'Chemistry', 'Biology', 'English (Core)', 'Physical Education (optional)'] },
    { stream: 'Commerce', subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics / Informatics Practices', 'English (Core)'] },
    { stream: 'Arts / Humanities', subjects: ['History', 'Geography', 'Political Science', 'Economics', 'English (Core)', 'Psychology / Sociology (optional)'] },
  ],
};

const CLASS_INFO: Record<number, { label: string; color: string; desc: string; examTip?: string }> = {
  6:  { label: 'Middle School',    color: 'from-blue-400 to-indigo-500',   desc: 'Foundation year — building strong basics in Maths, Science, and language.' },
  7:  { label: 'Middle School',    color: 'from-blue-400 to-indigo-500',   desc: 'Concepts deepen in Maths and Science. Strong reading and writing skills built in English and Tamil.' },
  8:  { label: 'Middle School',    color: 'from-blue-400 to-indigo-500',   desc: 'Final year of middle school — preparing for the transition to secondary. Critical year for Maths.' },
  9:  { label: 'Secondary',        color: 'from-violet-500 to-purple-600', desc: 'Board-syllabus subjects begin in full. Class 9 performance directly affects Class 10 readiness.' },
  10: { label: 'Secondary',        color: 'from-violet-500 to-purple-600', desc: 'Board exam year for CBSE, ICSE, and TN State Board. Intensive revision and mock exams in the final term.', examTip: 'Class 10 board exams: CBSE (Feb-Mar), ICSE (Feb-Mar), TN SSLC (Mar-Apr). Practice previous year papers from January.' },
  11: { label: 'Senior Secondary', color: 'from-rose-500 to-orange-500',   desc: 'Stream selection year. The foundation of Class 11 directly determines Class 12 scores and JEE/NEET performance.', examTip: 'JEE/NEET aspirants: start in Class 11 — 50% of the entrance syllabus is Class 11.' },
  12: { label: 'Senior Secondary', color: 'from-rose-500 to-orange-500',   desc: 'Board exam + entrance exam year. The most critical academic year for every student.', examTip: 'Class 12 board + JEE Main (Jan & Apr) + NEET UG (May) — all in the same year. Time management is key.' },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { classSlug } = await params;
  const n = parseClassNumber(classSlug);
  if (!n) return { title: 'Class Not Found' };
  const info = CLASS_INFO[n];
  return { title: `Class ${n} Tuition — ${info.label} | Global Minds Academy`, description: `Class ${n} tuition at GMA Perumbakkam. ${info.desc}` };
}

export default async function ClassDetailPage({ params }: PageProps) {
  const { classSlug } = await params;
  const classNumber = parseClassNumber(classSlug);

  if (!classNumber) {
    return (<><Navbar /><main className="pt-32 min-h-screen bg-[#FBFDFD]"><div className="container-wide"><EmptyState icon={GraduationCap} title="Class Not Found" description="Choose a class from 6 to 12." actionLabel="View Classes" actionHref="/classes" /></div></main><Footer /></>);
  }

  const boards = getAllEducationBoards().filter((b) => b.classes.includes(classNumber));
  const info = CLASS_INFO[classNumber];
  const subjects = CLASS_SUBJECTS[classNumber] ?? [];
  const prevClass = classNumber > 6 ? classNumber - 1 : null;
  const nextClass = classNumber < 12 ? classNumber + 1 : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FBFDFD]">
        <section className="bg-gradient-to-b from-slate-50 via-teal-50/20 to-white pt-32 pb-16 border-b border-slate-200/80">
          <div className="container-wide max-w-4xl">
            <Link href="/classes" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-brand-700 mb-6">
              <ArrowLeft className="w-4 h-4" /> All Classes
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center shadow-lg`}>
                <span className="text-white font-display font-black text-2xl">{classNumber}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">{info.label}</span>
                <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900">Class {classNumber}</h1>
              </div>
            </div>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed mb-6">{info.desc}</p>
            {info.examTip && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 max-w-2xl">
                <p className="text-sm text-amber-800"><strong>Exam Note:</strong> {info.examTip}</p>
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              <Link href={`/courses?class=${classNumber}`} className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/25">
                Browse Class {classNumber} Courses <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-slate-50">Free Counselling</Link>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide max-w-4xl">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">Subjects for Class {classNumber}</h2>
            <p className="text-slate-500 text-sm mb-8">Subjects covered at GMA for Class {classNumber}. Exact list may vary by board — contact us to confirm.</p>
            <div className="space-y-5">
              {subjects.map((stream) => (
                <div key={stream.stream} className="card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center`}><BookOpen className="w-5 h-5 text-white" /></div>
                    <h3 className="font-display font-bold text-gray-900">{stream.stream}</h3>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {stream.subjects.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> {s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-4xl">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Available Boards for Class {classNumber}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {boards.map((board) => (
                <Link key={board.slug} href={`/boards/${board.slug}/class-${classNumber}`} className="card p-5 rounded-2xl border-2 border-slate-200 hover:border-brand-400 transition-colors group">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${board.color.gradient} flex items-center justify-center mb-3 shadow-sm`}>
                    <span className="text-white text-xs font-black">{board.name.substring(0, 4)}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-brand-700">{board.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{board.fullName}</p>
                  <p className="text-xs text-brand-600 font-semibold mt-2 group-hover:underline">View Class {classNumber} details</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide max-w-4xl">
            <div className="flex justify-between gap-4">
              {prevClass ? (
                <Link href={`/classes/class-${prevClass}`} className="card p-5 flex items-center gap-3 hover:border-brand-400 transition-colors group flex-1">
                  <ArrowLeft className="w-5 h-5 text-brand-500" />
                  <div><p className="text-xs text-gray-500">Previous</p><p className="font-bold text-gray-900 group-hover:text-brand-700">Class {prevClass}</p></div>
                </Link>
              ) : <div className="flex-1" />}
              {nextClass ? (
                <Link href={`/classes/class-${nextClass}`} className="card p-5 flex items-center gap-3 justify-end hover:border-brand-400 transition-colors group flex-1 text-right">
                  <div><p className="text-xs text-gray-500">Next</p><p className="font-bold text-gray-900 group-hover:text-brand-700">Class {nextClass}</p></div>
                  <ArrowRight className="w-5 h-5 text-brand-500" />
                </Link>
              ) : <div className="flex-1" />}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
