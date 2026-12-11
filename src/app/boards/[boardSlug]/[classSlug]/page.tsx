import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { EDUCATION_BOARDS, getBoardBySlug, getClassInfo, getCurriculumLevel } from '@/data/education';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Target } from 'lucide-react';

interface PageProps {
  params: Promise<{ boardSlug: string; classSlug: string }>;
}

interface ClassGuidance {
  description: string;
  focus: string[];
  outcomes: string[];
}

const BOARD_CLASS_GUIDANCE: Record<string, Record<number, ClassGuidance>> = {
  cbse: {
    6: { description: 'Build confident NCERT foundations in Mathematics, Science, languages, and Social Science while establishing a consistent study routine.', focus: ['NCERT concept clarity', 'Basic numeracy and scientific reasoning', 'Reading, writing, and revision habits'], outcomes: ['Understand core concepts', 'Complete homework independently', 'Prepare for higher classes confidently'] },
    7: { description: 'Strengthen Class 6 concepts and learn to apply them through chapter-wise practice, reasoning, and structured answer writing.', focus: ['Concept application', 'Chapter-wise practice', 'Improved written explanations'], outcomes: ['Connect topics across chapters', 'Improve accuracy', 'Use a planned revision cycle'] },
    8: { description: 'Consolidate middle-school fundamentals and develop the analytical skills needed for the more demanding secondary syllabus.', focus: ['Advanced NCERT concepts', 'Problem-solving strategies', 'Exam-style question practice'], outcomes: ['Handle multi-step problems', 'Write organised answers', 'Transition smoothly to Class 9'] },
    9: { description: 'Develop deeper subject understanding and a disciplined preparation pattern that creates a strong base for the Class 10 Board examination.', focus: ['Detailed NCERT coverage', 'High-order problem solving', 'Chapter tests and error review'], outcomes: ['Master Class 9 fundamentals', 'Improve test accuracy', 'Build a Class 10 study plan'] },
    10: { description: 'Follow a board-focused plan covering the complete NCERT syllabus, revision cycles, sample papers, and timed answer practice.', focus: ['Complete syllabus coverage', 'Board-format practice', 'Revision and time management'], outcomes: ['Attempt board questions confidently', 'Improve presentation', 'Enter Class 11 with a clear stream plan'] },
    11: { description: 'Build subject depth for the selected CBSE stream while balancing NCERT learning, entrance-exam foundations, and regular assessments.', focus: ['Stream-specific NCERT depth', 'Concept-to-question practice', 'Weekly tests and doubt support'], outcomes: ['Strengthen stream fundamentals', 'Develop exam stamina', 'Choose a focused Class 12 plan'] },
    12: { description: 'Balance full syllabus completion, board-answer practice, and JEE/NEET preparation through a focused revision and test calendar.', focus: ['Board and entrance alignment', 'Full-length mock tests', 'Targeted weak-area revision'], outcomes: ['Complete syllabus on schedule', 'Improve final exam accuracy', 'Prepare confidently for next-stage admissions'] },
  },
  ib: {
    6: { description: 'Support MYP learning through inquiry, interdisciplinary links, and clear development of the subject skills expected in the early years.', focus: ['Inquiry-based concepts', 'Approaches to learning', 'Clear reflection and organisation'], outcomes: ['Ask meaningful questions', 'Connect ideas across subjects', 'Build independent learning habits'] },
    7: { description: 'Deepen MYP subject understanding with purposeful inquiry, collaborative tasks, and guided reflection on learning progress.', focus: ['Research and investigation', 'Subject-specific skills', 'Organised reflection'], outcomes: ['Use evidence in explanations', 'Work effectively in groups', 'Strengthen academic organisation'] },
    8: { description: 'Prepare for later MYP years through conceptual learning, criterion-based assessment, and stronger written and oral communication.', focus: ['Conceptual connections', 'Criterion-aligned tasks', 'Communication and analysis'], outcomes: ['Interpret assessment criteria', 'Explain ideas with evidence', 'Manage longer assignments'] },
    9: { description: 'Build MYP Years 4-5 readiness with advanced inquiry, subject command terms, and structured preparation for the Personal Project.', focus: ['MYP command terms', 'Research and analysis', 'Personal Project planning'], outcomes: ['Apply subject criteria', 'Plan an extended inquiry', 'Present evidence clearly'] },
    10: { description: 'Consolidate MYP learning, complete the Personal Project, and prepare for the transition to the Diploma Programme or another senior pathway.', focus: ['Personal Project support', 'Criterion-based review', 'DP readiness planning'], outcomes: ['Complete a strong Personal Project', 'Evaluate learning outcomes', 'Choose suitable DP subjects'] },
    11: { description: 'Support Diploma Programme subject groups and the core with structured planning for assessments, TOK, the Extended Essay, and CAS.', focus: ['DP subject depth', 'TOK and core planning', 'IA and Extended Essay guidance'], outcomes: ['Manage DP assessment deadlines', 'Develop evidence-based arguments', 'Build a balanced core portfolio'] },
    12: { description: 'Create a focused DP completion plan covering final assessments, Internal Assessments, the Extended Essay, and university application priorities.', focus: ['Final DP revision', 'IA and essay completion', 'University pathway preparation'], outcomes: ['Complete DP requirements', 'Perform confidently in final exams', 'Prepare for university transition'] },
  },
  igcse: {
    6: { description: 'Introduce Cambridge Lower Secondary concepts through enquiry, practical learning, and strong foundations in English, Mathematics, and Science.', focus: ['Cambridge Lower Secondary concepts', 'English and numeracy fluency', 'Inquiry and practical skills'], outcomes: ['Explain concepts clearly', 'Use evidence in answers', 'Develop independent study routines'] },
    7: { description: 'Build confidence across Cambridge Lower Secondary subjects with deeper conceptual work and regular application-based practice.', focus: ['Concept development', 'Problem-solving', 'Written and oral communication'], outcomes: ['Apply knowledge in new contexts', 'Improve accuracy', 'Prepare for upper-secondary choices'] },
    8: { description: 'Consolidate Lower Secondary learning and prepare students for the subject demands and assessment style of Cambridge IGCSE.', focus: ['IGCSE readiness', 'Subject skills', 'Progress checks and feedback'], outcomes: ['Understand subject expectations', 'Use effective revision methods', 'Choose suitable IGCSE subjects'] },
    9: { description: 'Begin the IGCSE programme with a clear subject plan, Cambridge-aligned concept teaching, and structured practice using past-paper questions.', focus: ['IGCSE syllabus coverage', 'Cambridge question styles', 'Subject-specific skills'], outcomes: ['Build a strong syllabus base', 'Recognise command words', 'Track progress by topic'] },
    10: { description: 'Complete IGCSE preparation with timed past papers, examiner-focused feedback, revision planning, and final exam technique.', focus: ['Past-paper practice', 'Examiner expectations', 'Timed revision and review'], outcomes: ['Apply marking schemes accurately', 'Manage exam time', 'Enter senior studies with confidence'] },
    11: { description: 'Develop AS Level subject depth with independent learning, analysis, and Cambridge-style assessment preparation for university pathways.', focus: ['AS Level concept depth', 'Independent analysis', 'Application and evaluation'], outcomes: ['Handle advanced subject content', 'Write well-supported answers', 'Plan AS assessment preparation'] },
    12: { description: 'Prepare for A Level completion and university applications with focused syllabus revision, past papers, and targeted feedback.', focus: ['A Level syllabus mastery', 'Full-length exam practice', 'University subject readiness'], outcomes: ['Complete final assessments confidently', 'Improve high-level responses', 'Prepare for next-stage study'] },
  },
};

function parseClassNumber(classSlug: string): number | undefined {
  const match = /^class-(\d+)$/.exec(classSlug);
  if (!match) return undefined;
  const classNumber = Number(match[1]);
  return classNumber >= 6 && classNumber <= 12 ? classNumber : undefined;
}

export function generateStaticParams() {
  return EDUCATION_BOARDS.flatMap((board) =>
    board.classes.map((classNumber) => ({
      boardSlug: board.slug,
      classSlug: `class-${classNumber}`,
    })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { boardSlug, classSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  const classNumber = parseClassNumber(classSlug);
  if (!board || !classNumber || !board.classes.includes(classNumber)) {
    return { title: 'Class Not Found' };
  }
  return {
    title: `${board.menuName} Class ${classNumber}`,
    description: `${board.curriculum} information, subject outline, and class guidance for Class ${classNumber}.`,
  };
}

export default async function BoardClassPage({ params }: PageProps) {
  const { boardSlug, classSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  const classNumber = parseClassNumber(classSlug);
  if (!board || !classNumber || !board.classes.includes(classNumber)) notFound();

  const classInfo = getClassInfo(classNumber);
  if (!classInfo) notFound();
  const curriculumLevel = getCurriculumLevel(classNumber);
  const stage = board.stages[curriculumLevel];
  const guidance = BOARD_CLASS_GUIDANCE[board.slug]?.[classNumber];
  const previousClass = board.classes.includes(classNumber - 1) ? classNumber - 1 : undefined;
  const nextClass = board.classes.includes(classNumber + 1) ? classNumber + 1 : undefined;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-32">
        <section className="container-wide pb-14">
          <Link href={`/boards/${board.slug}`} className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" /> {board.menuName}
          </Link>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">{stage.label} · {board.curriculum}</p>
          <h1 className="mb-4 text-4xl font-black text-slate-900 sm:text-5xl">
            {board.menuName} - Class {classNumber}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">{guidance?.description ?? classInfo.description}</p>
          <div className="mt-7 grid max-w-4xl gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Programme stage</p>
              <p className="mt-1 font-semibold text-slate-900">{stage.label}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Learning format</p>
              <p className="mt-1 font-semibold text-slate-900">{board.slug === 'cbse' ? 'Online & offline' : 'Personalised online'}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Class support</p>
              <p className="mt-1 font-semibold text-slate-900">Small groups / 1:1</p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="container-wide grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-700">Curriculum focus</p>
                  <h2 className="text-2xl font-bold text-slate-900">What Class {classNumber} covers</h2>
                </div>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-slate-600">{stage.description}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {stage.subjects.map((subject) => (
                  <li key={subject} className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-700">{subject}</li>
                ))}
              </ul>
              {stage.streams && (
                <div className="mt-7 space-y-5">
                  {stage.streams.map((stream) => (
                    <div key={stream.name} className="border-t border-slate-100 pt-4">
                      <h3 className="mb-2 font-semibold text-slate-900">{stream.name}</h3>
                      <p className="text-sm leading-relaxed text-slate-600">{stream.subjects.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-6 text-xs leading-relaxed text-slate-500">
                Subject offerings and assessment details can vary by school. Confirm the current
                syllabus with the student&apos;s school.
              </p>
            </article>

            <div className="space-y-6">
              <aside className="rounded-3xl border border-brand-100 bg-brand-50/70 p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <Target className="h-5 w-5 text-brand-700" />
                  <h2 className="text-xl font-bold text-slate-900">Learning priorities</h2>
                </div>
                <ul className="space-y-3">
                  {guidance?.focus.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </aside>
              <aside className="rounded-3xl bg-brand-800 p-6 text-white sm:p-8">
                <h2 className="mb-3 text-xl font-bold">What students gain</h2>
                <ul className="mb-6 space-y-3">
                  {guidance?.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-teal-50/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-brand-800 hover:bg-teal-50">
                  Ask about Class {classNumber} tuition <ArrowRight className="h-4 w-4" />
                </Link>
              </aside>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide max-w-5xl rounded-3xl border border-slate-200 p-6 sm:p-8">
            <h2 className="mb-3 text-xl font-bold text-slate-900">About this {board.menuName} pathway</h2>
            <p className="text-sm leading-relaxed text-slate-600">{board.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{board.classNote}</p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide flex justify-between gap-4">
            {previousClass ? (
              <Link href={`/boards/${board.slug}/class-${previousClass}`} className="rounded-xl border border-slate-200 p-4 hover:border-brand-500">
                <span className="block text-xs text-slate-500">Previous class</span>
                <span className="font-semibold text-slate-900">Class {previousClass}</span>
              </Link>
            ) : <span />}
            {nextClass ? (
              <Link href={`/boards/${board.slug}/class-${nextClass}`} className="rounded-xl border border-slate-200 p-4 text-right hover:border-brand-500">
                <span className="block text-xs text-slate-500">Next class</span>
                <span className="font-semibold text-slate-900">Class {nextClass}</span>
              </Link>
            ) : <span />}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
