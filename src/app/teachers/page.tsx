import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TeachersList from '@/components/teachers/TeachersList';

export const metadata: Metadata = {
  title: 'Teachers — Global Minds Academy',
  description:
    'Meet verified Global Minds Academy teachers who have chosen to appear in the public directory.',
};

export default function TeachersPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-16 border-b border-slate-200/80">
          <div className="container-wide text-center">
            <p className="text-sm font-semibold text-brand-700 mb-3">Global Minds Academy</p>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4">
              Meet Our <span className="text-blue-600">Teachers</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-7">
              Browse verified teacher profiles that have been approved for public display.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/courses" className="btn-primary">Explore Courses</Link>
              <Link href="/register" className="btn-secondary">Register as a Teacher</Link>
            </div>
          </div>
        </section>
        <section className="section-padding">
          <div className="container-wide">
            <TeachersList />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
