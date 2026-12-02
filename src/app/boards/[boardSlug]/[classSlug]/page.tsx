import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { EDUCATION_BOARDS, getBoardBySlug, getClassInfo, getCurriculumLevel } from '@/data/education';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PageProps {
  params: Promise<{ boardSlug: string; classSlug: string }>;
}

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
  const previousClass = board.classes.includes(classNumber - 1) ? classNumber - 1 : undefined;
  const nextClass = board.classes.includes(classNumber + 1) ? classNumber + 1 : undefined;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-32">
        <section className="container-wide pb-12">
          <Link href={`/boards/${board.slug}`} className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" /> {board.menuName}
          </Link>
          <p className="mb-3 text-sm font-semibold text-brand-700">{stage.label} · {board.curriculum}</p>
          <h1 className="mb-4 text-4xl font-black text-slate-900 sm:text-5xl">
            {board.menuName} - Class {classNumber}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">{classInfo.description}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-500">{stage.description}</p>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="container-wide grid gap-8 lg:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="mb-5 text-2xl font-bold text-slate-900">Class {classNumber} subject areas</h2>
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

            <aside className="rounded-2xl border border-brand-100 bg-brand-50/60 p-6 sm:p-8">
              <h2 className="mb-3 text-xl font-bold text-slate-900">About this pathway</h2>
              <p className="mb-5 text-sm leading-relaxed text-slate-700">{board.description}</p>
              <p className="mb-6 text-sm leading-relaxed text-slate-600">{board.classNote}</p>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 font-semibold text-white hover:bg-brand-800">
                Ask about Class {classNumber} tuition <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>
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
