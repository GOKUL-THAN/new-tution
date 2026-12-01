import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EmptyState from '@/components/ui/EmptyState';
import { ArrowLeft, ExternalLink, GraduationCap } from 'lucide-react';
import { getBoardBySlug, getAllEducationBoards } from '@/data/education';

interface PageProps {
  params: Promise<{ boardSlug: string; classSlug: string }>;
}

function parseClassNumber(slug: string): number | null {
  const match = slug.match(/^class-(\d+)$/);
  if (!match) return null;
  const classNumber = Number(match[1]);
  return classNumber >= 6 && classNumber <= 12 ? classNumber : null;
}

export async function generateStaticParams() {
  return getAllEducationBoards().flatMap((board) =>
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

  if (!board || !classNumber) return { title: 'Class Not Found' };

  return {
    title: `${board.name} Class ${classNumber}`,
    description: `${board.name} Class ${classNumber} information and official board link.`,
  };
}

export default async function BoardClassPage({ params }: PageProps) {
  const { boardSlug, classSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  const classNumber = parseClassNumber(classSlug);

  if (!board || !classNumber || !board.classes.includes(classNumber)) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen bg-[#FBFDFD]">
          <div className="container-wide">
            <EmptyState
              icon={GraduationCap}
              title="Class Not Found"
              description="The requested class is not available for this board."
              actionLabel="View Education Boards"
              actionHref="/boards"
            />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FBFDFD]">
        <section className="bg-gradient-to-b from-slate-50 via-teal-50/20 to-white pt-32 pb-16 border-b border-slate-200/80">
          <div className="container-wide max-w-4xl">
            <Link
              href={`/boards/${board.slug}`}
              className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-brand-700 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              {board.name}
            </Link>
            <p className="text-sm font-semibold text-brand-700 mb-2">{board.fullName}</p>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900">
              {board.name} · Class {classNumber}
            </h1>
            <p className="mt-4 text-slate-600">{board.description}</p>
            <a
              href={board.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-800"
            >
              Visit official website <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
