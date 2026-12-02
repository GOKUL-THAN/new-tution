import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CourseCatalogClient, { type CatalogCourse } from '@/components/courses/CourseCatalogClient';
import { Prisma } from '@prisma/client';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Courses — School Tuition, JEE, NEET & Competitive Exams',
  description:
    'Browse published courses for JEE, NEET, School Boards, and competitive entrance examinations at Global Minds Academy.',
};

interface PageProps {
  searchParams: Promise<{ subject?: string }>;
}

export default async function CoursesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const selectedSubject = params.subject ? params.subject.toLowerCase() : 'all';

  let courses: CatalogCourse[] = [];
  let catalogueUnavailable = false;

  try {
    const rows = await prisma.course.findMany({
      where: { status: 'PUBLISHED' },
      select: {
        id: true,
        title: true,
        slug: true,
        shortDescription: true,
        description: true,
        level: true,
        examCategory: true,
        duration: true,
        isFree: true,
        price: true,
        isFeatured: true,
        subject: { select: { name: true, slug: true } },
        modules: { select: { lessons: { select: { id: true } } } },
      },
      orderBy: [{ isFeatured: 'desc' }, { publishedAt: 'desc' }],
    });

    courses = rows.map((c) => ({
      id: c.id,
      title: c.title,
      slug: c.slug,
      shortDescription: c.shortDescription,
      description: c.description,
      level: c.level,
      examCategory: c.examCategory,
      duration: c.duration,
      isFree: c.isFree,
      price: c.price,
      isFeatured: c.isFeatured,
      subject: c.subject,
      lessonCount: c.modules.reduce((acc, m) => acc + m.lessons.length, 0),
    }));
  } catch (error) {
    if (!(error instanceof Prisma.PrismaClientInitializationError)) throw error;
    catalogueUnavailable = true;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50/40">
        {catalogueUnavailable ? (
          <div className="container-wide pt-36 pb-20">
            <div role="alert" className="card p-10 text-center text-amber-800">
              Course listings are temporarily unavailable because the course database cannot be reached. Please try again later.
            </div>
          </div>
        ) : (
          <CourseCatalogClient courses={courses} initialSubject={selectedSubject} />
        )}
      </main>
      <Footer />
    </>
  );
}
