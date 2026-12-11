import { notFound, redirect } from 'next/navigation';
import { CLASS_NUMBERS } from '@/data/education';

interface PageProps {
  params: Promise<{ classSlug: string }>;
}

function parseClassNumber(classSlug: string): number | undefined {
  const match = /^class-(\d+)$/.exec(classSlug);
  if (!match) return undefined;
  const classNumber = Number(match[1]);
  return CLASS_NUMBERS.includes(classNumber) ? classNumber : undefined;
}

export function generateStaticParams() {
  return CLASS_NUMBERS.map((classNumber) => ({
    classSlug: `class-${classNumber}`,
  }));
}

export default async function ClassRedirect({ params }: PageProps) {
  const { classSlug } = await params;
  const classNumber = parseClassNumber(classSlug);
  if (!classNumber) notFound();

  redirect(`/classes?class=${classNumber}#class-details-${classNumber}`);
}
