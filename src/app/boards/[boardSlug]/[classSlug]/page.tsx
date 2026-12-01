import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EmptyState from '@/components/ui/EmptyState';
import { ArrowLeft, ArrowRight, ExternalLink, GraduationCap, BookOpen, CheckCircle2 } from 'lucide-react';
import { getBoardBySlug, getAllEducationBoards } from '@/data/education';

interface PageProps { params: Promise<{ boardSlug: string; classSlug: string }>; }

function parseClassNumber(slug: string): number | null {
  const match = slug.match(/^class-(\d+)$/);
  if (!match) return null;
  const n = Number(match[1]);
  return n >= 6 && n <= 12 ? n : null;
}

export async function generateStaticParams() {
  return getAllEducationBoards().flatMap((board) =>
    board.classes.map((cn) => ({ boardSlug: board.slug, classSlug: `class-${cn}` })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { boardSlug, classSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  const n = parseClassNumber(classSlug);
  if (!board || !n) return { title: 'Class Not Found' };
  return {
    title: `${board.name} Class ${n} Subjects & Tuition | Global Minds Academy`,
    description: `${board.name} Class ${n} subjects at GMA Perumbakkam. ${board.description}`,
  };
}

type StreamSubjects = { stream: string; subjects: string[] };

const BOARD_CLASS_SUBJECTS: Record<string, Record<number, StreamSubjects[]>> = {
  cbse: {
    6:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi / Sanskrit', 'Computer Science (optional)'] }],
    7:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi / Sanskrit'] }],
    8:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi / Sanskrit', 'Computer Applications (optional)'] }],
    9:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science (History, Geography, Civics, Economics)', 'English', 'Hindi Course A/B or Tamil'] }],
    10: [{ stream: 'All (Board Exam)', subjects: ['Mathematics (Standard / Basic)', 'Science', 'Social Science', 'English', 'Hindi Course A/B or Tamil', 'Information Technology (optional)'] }],
    11: [
      { stream: 'Science — PCM (JEE)', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English Core', 'Computer Science / Physical Education / Economics'] },
      { stream: 'Science — PCB (NEET)', subjects: ['Physics', 'Chemistry', 'Biology', 'English Core', 'Physical Education / Biotechnology'] },
      { stream: 'Commerce', subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics / Applied Mathematics', 'English Core'] },
      { stream: 'Humanities', subjects: ['History', 'Geography', 'Political Science', 'Economics', 'English Core', 'Psychology / Sociology'] },
    ],
    12: [
      { stream: 'Science — PCM (JEE)', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English Core', 'Computer Science / Physical Education'] },
      { stream: 'Science — PCB (NEET)', subjects: ['Physics', 'Chemistry', 'Biology', 'English Core', 'Physical Education / Biotechnology'] },
      { stream: 'Commerce', subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics / Applied Mathematics', 'English Core'] },
      { stream: 'Humanities', subjects: ['History', 'Geography', 'Political Science', 'Economics', 'English Core', 'Psychology / Sociology'] },
    ],
  },
  icse: {
    6:  [{ stream: 'All', subjects: ['Mathematics', 'Science (Physics, Chemistry, Biology)', 'History & Civics', 'Geography', 'English Language', 'Second Language (Tamil / Hindi)'] }],
    7:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'History & Civics', 'Geography', 'English Language', 'Second Language'] }],
    8:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'History & Civics', 'Geography', 'English Language', 'Second Language', 'Computer Applications (optional)'] }],
    9:  [{ stream: 'All', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History & Civics', 'Geography', 'English Language', 'Second Language', 'Commercial Studies (optional)'] }],
    10: [{ stream: 'All (ICSE Board Exam)', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History & Civics', 'Geography', 'English Language', 'Second Language', 'Computer Applications (optional)'] }],
    11: [
      { stream: 'Science (ISC)', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science / Biology'] },
      { stream: 'Commerce (ISC)', subjects: ['Accounts', 'Commerce', 'Economics', 'Mathematics', 'English'] },
      { stream: 'Arts (ISC)', subjects: ['History', 'Political Science', 'Economics', 'Geography', 'English'] },
    ],
    12: [
      { stream: 'Science (ISC Board)', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science / Biology'] },
      { stream: 'Commerce (ISC Board)', subjects: ['Accounts', 'Commerce', 'Economics', 'Mathematics', 'English'] },
      { stream: 'Arts (ISC Board)', subjects: ['History', 'Political Science', 'Economics', 'Geography', 'English'] },
    ],
  },
  'tn-state-board': {
    6:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil (First Language)', 'English (Second Language)'] }],
    7:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil', 'English'] }],
    8:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil', 'English'] }],
    9:  [{ stream: 'All', subjects: ['Mathematics', 'Science (Physics, Chemistry, Biology)', 'Social Science', 'Tamil', 'English'] }],
    10: [{ stream: 'All (SSLC Board Exam)', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil', 'English', 'Third Language (optional)'] }],
    11: [
      { stream: 'Science — Maths Group', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Tamil / English', 'Computer Science / Biology'] },
      { stream: 'Science — Biology Group', subjects: ['Physics', 'Chemistry', 'Biology', 'Tamil / English', 'Zoology / Botany'] },
      { stream: 'Commerce Group', subjects: ['Accountancy', 'Commerce', 'Economics', 'Tamil / English', 'Computer Applications'] },
    ],
    12: [
      { stream: 'Science — Maths Group (HSC)', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Tamil / English', 'Computer Science / Biology'] },
      { stream: 'Science — Biology Group (HSC)', subjects: ['Physics', 'Chemistry', 'Biology', 'Tamil / English', 'Zoology / Botany'] },
      { stream: 'Commerce Group (HSC)', subjects: ['Accountancy', 'Commerce', 'Economics', 'Tamil / English', 'Computer Applications'] },
    ],
  },
  'tn-matriculation': {
    6:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil', 'English'] }],
    7:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil', 'English'] }],
    8:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil', 'English'] }],
    9:  [{ stream: 'All', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil', 'English', 'Computer Science (optional)'] }],
    10: [{ stream: 'All (Matriculation Board Exam)', subjects: ['Mathematics', 'Science', 'Social Science', 'Tamil', 'English', 'Computer Science (optional)'] }],
  },
  ib: {
    6:  [{ stream: 'MYP Year 1', subjects: ['Mathematics', 'Sciences', 'Individuals & Societies', 'Language & Literature (English)', 'Language Acquisition (Tamil / French / German)', 'Arts', 'Physical & Health Education'] }],
    7:  [{ stream: 'MYP Year 2', subjects: ['Mathematics', 'Sciences', 'Individuals & Societies', 'Language & Literature', 'Language Acquisition', 'Arts', 'PHE'] }],
    8:  [{ stream: 'MYP Year 3', subjects: ['Mathematics', 'Sciences', 'Individuals & Societies', 'Language & Literature', 'Language Acquisition', 'Arts', 'Design'] }],
    9:  [{ stream: 'MYP Year 4', subjects: ['Mathematics', 'Sciences', 'Individuals & Societies', 'Language & Literature', 'Language Acquisition', 'Arts', 'Design'] }],
    10: [{ stream: 'MYP Year 5 (eAssessment)', subjects: ['Mathematics', 'Sciences', 'Individuals & Societies', 'Language & Literature', 'Language Acquisition', 'Arts', 'Design', 'Personal Project'] }],
    11: [{ stream: 'DP Year 1', subjects: ['Language A (English / Tamil)', 'Language B (French / German / Spanish)', 'Individuals & Societies', 'Sciences (Physics/Chemistry/Biology)', 'Mathematics (AA/AI)', 'Arts / Elective', 'TOK, Extended Essay, CAS'] }],
    12: [{ stream: 'DP Year 2 (IB Exams)', subjects: ['All DP subjects continued', 'Internal Assessments (IAs) due', 'Extended Essay submission', 'TOK exhibition and essay', 'IB Diploma Examinations (May series)'] }],
  },
  igcse: {
    6:  [{ stream: 'Lower Secondary Year 7', subjects: ['Mathematics', 'Science', 'English', 'Second Language (Tamil / French / German)', 'History', 'Geography'] }],
    7:  [{ stream: 'Lower Secondary Year 8', subjects: ['Mathematics', 'Science', 'English', 'Second Language', 'History', 'Geography', 'ICT'] }],
    8:  [{ stream: 'Lower Secondary Year 9', subjects: ['Mathematics', 'Science', 'English', 'Second Language', 'History', 'Geography', 'ICT'] }],
    9:  [{ stream: 'IGCSE Year 1', subjects: ['Mathematics (Core / Extended)', 'Physics', 'Chemistry', 'Biology', 'English Language', 'Second Language', 'History / Geography / Economics (optional)'] }],
    10: [{ stream: 'IGCSE Year 2 — Cambridge Exams', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English Language', 'Second Language', 'Humanities elective', 'ICT / Computer Science'] }],
    11: [{ stream: 'AS Level', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Further Mathematics (optional)', 'English Language', 'Economics / History'] }],
    12: [{ stream: 'A Level', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English Language', 'Economics / History', 'Further Mathematics (optional)'] }],
  },
};

export default async function BoardClassPage({ params }: PageProps) {
  const { boardSlug, classSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  const classNumber = parseClassNumber(classSlug);

  if (!board || !classNumber || !board.classes.includes(classNumber)) {
    return (<><Navbar /><main className="pt-32 min-h-screen bg-[#FBFDFD]"><div className="container-wide"><EmptyState icon={GraduationCap} title="Class Not Found" description="The requested class is not available for this board." actionLabel="View Boards" actionHref="/boards" /></div></main><Footer /></>);
  }

  const boardSubjects = BOARD_CLASS_SUBJECTS[board.slug]?.[classNumber] ?? [];
  const prevClass = board.classes.includes(classNumber - 1) ? classNumber - 1 : null;
  const nextClass = board.classes.includes(classNumber + 1) ? classNumber + 1 : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FBFDFD]">
        <section className="bg-gradient-to-b from-slate-50 via-teal-50/20 to-white pt-32 pb-16 border-b border-slate-200/80">
          <div className="container-wide max-w-4xl">
            <Link href={`/boards/${board.slug}`} className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-brand-700 mb-6">
              <ArrowLeft className="w-4 h-4" /> {board.name} — All Classes
            </Link>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${board.color.gradient} text-white mb-3`}>{board.name}</div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-3">{board.name} · Class {classNumber}</h1>
            <p className="text-slate-600 max-w-2xl leading-relaxed mb-2">{board.description}</p>
            <p className="text-slate-500 text-sm mb-6">Authority: {board.authority}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={`/courses?class=${classNumber}&board=${board.slug}`} className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md">
                Browse Courses <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={board.officialWebsite} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-slate-50">
                Official {board.name} Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {boardSubjects.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-wide max-w-4xl">
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">{board.name} Class {classNumber} Subjects</h2>
              <p className="text-slate-500 text-sm mb-8">Subject list for {board.name} Class {classNumber} as taught at GMA. Final subject combination depends on the specific school.</p>
              <div className="space-y-5">
                {boardSubjects.map((stream) => (
                  <div key={stream.stream} className="card p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${board.color.gradient} flex items-center justify-center`}><BookOpen className="w-5 h-5 text-white" /></div>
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
        )}

        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-4xl">
            <div className="card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <h3 className="font-display font-bold text-gray-900 text-lg mb-1">Join {board.name} Class {classNumber} at GMA</h3>
                <p className="text-sm text-gray-600">Small batches · Expert teachers · English and Tamil · Perumbakkam, Chennai</p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link href="/contact" className="btn-primary text-sm">Enquire Now</Link>
                <Link href="/admissions" className="btn-secondary text-sm">Admissions</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide max-w-4xl">
            <div className="flex justify-between gap-4">
              {prevClass ? (
                <Link href={`/boards/${board.slug}/class-${prevClass}`} className="card p-5 flex items-center gap-3 hover:border-brand-400 transition-colors group flex-1">
                  <ArrowLeft className="w-5 h-5 text-brand-500" />
                  <div><p className="text-xs text-gray-500">Previous</p><p className="font-bold text-gray-900 group-hover:text-brand-700">{board.name} Class {prevClass}</p></div>
                </Link>
              ) : <div className="flex-1" />}
              {nextClass ? (
                <Link href={`/boards/${board.slug}/class-${nextClass}`} className="card p-5 flex items-center gap-3 justify-end hover:border-brand-400 transition-colors group flex-1 text-right">
                  <div><p className="text-xs text-gray-500">Next</p><p className="font-bold text-gray-900 group-hover:text-brand-700">{board.name} Class {nextClass}</p></div>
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
