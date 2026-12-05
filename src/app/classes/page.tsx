import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CLASS_INFO } from '@/data/education';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Classes 6-12 Tuition and Curriculum Information',
  description:
    'Explore class-level learning stages, subject areas, and related board pathways for Classes 6-12.',
};

export default function ClassesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-32">
        <section className="container-wide pb-12">
          <p className="mb-3 text-sm font-semibold text-brand-700">School tuition · CBSE, IB, IGCSE</p>
          <h1 className="mb-4 text-4xl font-black text-slate-900 sm:text-5xl">Classes 6-12</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">
            Choose a class to see its learning stage, common subject areas, and the boards with
            class-level information available.
          </p>
        </section>
        <section className="section-padding bg-slate-50">
          <div className="container-wide grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLASS_INFO.map((classInfo) => (
              <Link
                key={classInfo.number}
                href={`/classes/class-${classInfo.number}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-500"
              >
                <p className="mb-2 text-sm font-semibold text-brand-700">{classInfo.stage}</p>
                <h2 className="mb-3 text-2xl font-bold text-slate-900 group-hover:text-brand-700">
                  Class {classInfo.number}
                </h2>
                <p className="mb-5 text-sm leading-relaxed text-slate-600">{classInfo.description}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
                  View class information <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
