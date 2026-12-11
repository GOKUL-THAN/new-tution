import { notFound, redirect } from 'next/navigation';
import { EDUCATION_BOARDS, getBoardBySlug } from '@/data/education';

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

export default async function BoardClassRedirect({ params }: PageProps) {
  const { boardSlug, classSlug } = await params;
  const board = getBoardBySlug(boardSlug);
  const classNumber = parseClassNumber(classSlug);
  if (!board || !classNumber || !board.classes.includes(classNumber)) notFound();

  redirect(`/boards/${board.slug}?class=${classNumber}#classes`);
}
