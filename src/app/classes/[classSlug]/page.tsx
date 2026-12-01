import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EmptyState from '@/components/ui/EmptyState';
import { ArrowLeft, ArrowRight, GraduationCap } from 'lucide-react';
import { getAllEducationBoards } from '@/data/education';

interface PageProps {
  params: Promise<{ classSlug: string }>;
}

function parseClassNumber(slug: string): number | null {
  const match = slug.match(/^class-(\d+)$/);
  if (!match) return null;
  const classNumber = Number(match[1]);
  return classNumber >= 6 && classNumber <= 12 ? classNumber : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { classSlug } = await params;
  const classNumber = parseClassNumber(classSlug);

  return classNumber
    ? {
        title: `Class ${classNumber}`,
        description: `Class ${classNumber} information and available courses at Global Minds Academy.`,
      }
    : { title: 'Class Not Found' };
}

export default async function ClassDetailPage({ params }: PageProps) {
  const { classSlug } = await params;
  const classNumber = parseClassNumber(classSlug);

  if (!classNumber) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen bg-[#FBFDFD]">
          <div className="container-wide">
            <EmptyState
              icon={GraduationCap}
              title="Class Not Found"
              description="Choose a class from 6 to 12."
              actionLabel="View Classes"
              actionHref="/classes"
            />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const boards = getAllEducationBoards().filter((board) => board.classes.includes(classNumber));

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FBFDFD]">
        <section className="bg-gradient-to-b from-slate-50 via-teal-50/20 to-white pt-32 pb-16 border-b border-slate-200/80">
          <div className="container-wide max-w-4xl">
            <Link href="/classes" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-brand-700 mb-6">
              <ArrowLeft className="w-4 h-4" />
              All Classes
            </Link>
            <p className="text-sm font-semibold text-brand-700 mb-2">Class Information</p>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900">
              Class {classNumber}
            </h1>
            <Link
              href={`/courses?class=${classNumber}`}
              className="mt-6 inline-flex items-center gap-2 bg-brand-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-700"
            >
              Browse Class {classNumber} Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Education Boards</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {boards.map((board) => (
                <Link
                  key={board.slug}
                  href={`/boards/${board.slug}/class-${classNumber}`}
                  className="card p-5 rounded-2xl border border-slate-200 hover:border-brand-500 transition-colors"
                >
                  <h3 className="font-display font-bold text-lg text-slate-900">{board.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{board.fullName}</p>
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
