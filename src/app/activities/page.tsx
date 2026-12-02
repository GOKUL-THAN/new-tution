import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ActivitiesClient from '@/components/activities/ActivitiesClient';
import prisma from '@/lib/db';
import { Sparkles, Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Curricular & Extracurricular Activities | Global Minds Academy',
  description:
    'Science exhibitions, mathematics and science competitions, debate, quiz, coding, robotics, workshops, and student clubs at Global Minds Academy.',
};

export default async function ActivitiesPage() {
  const rows = await prisma.activity.findMany({
    where: { isPublished: true },
    include: { _count: { select: { registrations: true } } },
    orderBy: { createdAt: 'desc' },
  });

  const activities = rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    category: r.category,
    description: r.description,
    eligibility: r.eligibility,
    scheduleText: r.scheduleText,
    location: r.location,
    coordinator: r.coordinator,
    capacity: r.capacity,
    registrationOpen: r.registrationOpen,
    registeredCount: r._count.registrations,
  }));

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <section className="bg-gradient-to-b from-slate-50 via-amber-50/30 to-white pt-32 pb-16 border-b border-slate-200/80">
          <div className="container-wide">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold mb-4">
                <Sparkles className="w-4 h-4 text-amber-600" />
                Exhibitions · Coding · Robotics · Debate · Clubs
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
                Curricular &amp; <span className="text-brand-700">Extracurricular Activities</span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Build creativity, teamwork, scientific curiosity, and public speaking beyond textbooks through workshops, competitions, innovation projects, and student clubs.
              </p>
              <Link href="/olympiads" className="btn-secondary inline-flex items-center gap-2 text-sm">
                <Trophy className="w-4 h-4" /> Explore Olympiad Preparation
              </Link>
            </div>
          </div>
        </section>

        <ActivitiesClient activities={activities} />
      </main>
      <Footer />
    </>
  );
}
