import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { EDUCATION_BOARDS, CLASS_NUMBERS, getClassInfo } from '@/data/education';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PageProps {
  params: Promise<{ classSlug: string }>;
}

function parseClassNumber(classSlug: string): number | undefined {
  const match = /^class-(\d+)$/.exec(classSlug);
  if (!match) return undefined;
  const classNumber = Number(match[1]);
  return classNumber >= 6 && classNumber <= 12 ? classNumber : undefined;
}

export function generateStaticParams() {
  return CLASS_NUMBERS.map((classNumber) => ({ classSlug: `class-${classNumber}` }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { classSlug } = await params;
  const classNumber = parseClassNumber(classSlug);
  const classInfo = classNumber ? getClassInfo(classNumber) : undefined;
  if (!classInfo) return { title: 'Class Not Found' };
  return {
    title: `Class ${classInfo.number} Tuition and Subjects`,
    description: classInfo.description,
  };
}

export default async function ClassDetailPage({ params }: PageProps) {
  const { classSlug } = await params;
  const classNumber = parseClassNumber(classSlug);
  const classInfo = classNumber ? getClassInfo(classNumber) : undefined;
  if (!classInfo) notFound();

  const boards = EDUCATION_BOARDS.filter((board) => board.classes.includes(classInfo.number));
  const previousClass = classInfo.number > 6 ? classInfo.number - 1 : undefined;
  const nextClass = classInfo.number < 12 ? classInfo.number + 1 : undefined;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-32">
        <section className="container-wide pb-12">
          <Link href="/classes" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" /> All classes
          </Link>
          <p className="mb-3 text-sm font-semibold text-brand-700">{classInfo.stage}</p>
          <h1 className="mb-4 text-4xl font-black text-slate-900 sm:text-5xl">Class {classInfo.number}</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">{classInfo.description}</p>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="container-wide">
            <h2 className="mb-3 text-2xl font-bold text-slate-900">Common subject areas</h2>
            <p className="mb-7 max-w-3xl text-sm leading-relaxed text-slate-600">
              The exact subjects and names vary by board, school, and chosen programme.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {classInfo.subjects.map((subject) => (
                <li key={subject} className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                  {subject}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="mb-7 text-2xl font-bold text-slate-900">Choose a board</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {boards.map((board) => (
                <Link
                  key={board.slug}
                  href={`/boards/${board.slug}/class-${classInfo.number}`}
                  className="group rounded-xl border border-slate-200 p-5 transition hover:border-brand-500"
                >
                  <p className="mb-2 text-xs font-semibold text-brand-700">{board.curriculum}</p>
                  <h3 className="mb-3 font-bold text-slate-900 group-hover:text-brand-700">{board.menuName}</h3>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                    Class details <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="container-wide flex justify-between gap-4">
            {previousClass ? (
              <Link href={`/classes/class-${previousClass}`} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-brand-500">
                <span className="block text-xs text-slate-500">Previous class</span>
                <span className="font-semibold text-slate-900">Class {previousClass}</span>
              </Link>
            ) : <span />}
            {nextClass ? (
              <Link href={`/classes/class-${nextClass}`} className="rounded-xl border border-slate-200 bg-white p-4 text-right hover:border-brand-500">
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
