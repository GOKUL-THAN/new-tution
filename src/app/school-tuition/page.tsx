import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { EDUCATION_BOARDS, CLASS_NUMBERS } from '@/data/education';
import { ArrowRight, BookOpen, GraduationCap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'School Tuition for Classes 6-12',
  description:
    'Explore school tuition pathways, class information, and curriculum overviews for CBSE, ICSE/ISC, Tamil Nadu State Board, Matriculation, IB, and Cambridge.',
};

export default function SchoolTuitionPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <section className="border-b border-slate-200 bg-gradient-to-br from-slate-50 via-cyan-50 to-white pt-32 pb-16">
          <div className="container-wide">
            <div className="max-w-3xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm">
                <BookOpen className="h-4 w-4" />
                All boards · Classes 6-12
              </p>
              <h1 className="mb-5 text-4xl font-black text-slate-900 sm:text-5xl">
                School tuition, by board and class
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                Explore curriculum information and class-level subject guidance. Choose a board
                first, or start with a class to compare the available pathways.
              </p>
              <Link
                href="/classes"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 font-semibold text-white transition hover:bg-brand-800"
              >
                Browse Classes 6-12 <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white" id="boards">
          <div className="container-wide">
            <div className="mb-10">
              <h2 className="section-title">Choose an education board</h2>
              <p className="section-subtitle mt-3">
                Board programmes and grade mappings can differ. Each page outlines the usual
                curriculum stages and the classes covered here.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {EDUCATION_BOARDS.map((board) => (
                <article key={board.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="mb-2 text-sm font-semibold text-brand-700">{board.curriculum}</p>
                  <h3 className="mb-2 text-xl font-bold text-slate-900">{board.menuName}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600">{board.description}</p>
                  <p className="mb-5 text-sm text-slate-500">
                    Available class information: {board.classes[0]}-{board.classes[board.classes.length - 1]}
                  </p>
                  <Link
                    href={`/boards/${board.slug}`}
                    className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900"
                  >
                    View board and class information <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="container-wide">
            <div className="mb-8 flex items-center gap-3">
              <GraduationCap className="h-7 w-7 text-brand-700" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Class information</h2>
                <p className="mt-1 text-slate-600">Choose a class to see its learning stage and board options.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {CLASS_NUMBERS.map((classNumber) => (
                <Link
                  key={classNumber}
                  href={`/classes/class-${classNumber}`}
                  className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:border-brand-500 hover:text-brand-700"
                >
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Class</span>
                  <span className="mt-1 block text-2xl font-black">{classNumber}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
