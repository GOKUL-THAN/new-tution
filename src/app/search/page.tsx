import { T } from '@/components/site/SiteText';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlobalSearchClient from '@/components/search/GlobalSearchClient';
import { Search } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Search Courses, Boards, Languages & Exams',
  description:
    'Search Global Minds Academy courses, CBSE/IB/IGCSE boards, classes, languages, entrance exams, activities, and colleges.',
};

export default function SearchPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-10 border-b border-slate-200/80">
          <div className="container-wide">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold mb-4">
              <Search className="w-4 h-4 text-blue-600" />
              <T>Website-Wide Discovery</T>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-black text-slate-900 tracking-tight">
              <T>Search</T>{' '}<span className="text-brand-700"><T>Global Minds Academy</T></span>
            </h1>
            <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
              <T>Find courses, school boards, classes, subjects, languages, entrance exams, activities, college guides, and FAQs.</T>
            </p>
          </div>
        </section>

        <Suspense fallback={<div className="container-wide py-12 text-sm text-slate-500"><T>Loading search...</T></div>}>
          <GlobalSearchClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
