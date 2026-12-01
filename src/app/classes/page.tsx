import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { GraduationCap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Classes 6–12',
  description: 'Browse class information and available courses at Global Minds Academy.',
};

const classGroups = [
  {
    label: 'Middle School',
    range: 'Classes 6–8',
    color: 'from-blue-400 to-indigo-500',
    classes: [6, 7, 8],
  },
  {
    label: 'Secondary',
    range: 'Classes 9–10',
    color: 'from-violet-500 to-purple-600',
    classes: [9, 10],
  },
  {
    label: 'Senior Secondary',
    range: 'Classes 11–12',
    color: 'from-rose-500 to-orange-500',
    classes: [11, 12],
  },
];

export default function ClassesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 border-b border-slate-200/80">
          <div className="container-wide text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-4 shadow-xs">
              Class Information
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
              Classes <span className="text-blue-600">6–12</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
              Choose a class to view available courses and board information.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide space-y-12">
            {classGroups.map((group) => (
              <div key={group.label}>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${group.color} flex items-center justify-center shadow-lg`}>
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-gray-900">{group.label}</h2>
                    <p className="text-sm text-gray-500">{group.range}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {group.classes.map((classNumber) => (
                    <Link
                      key={classNumber}
                      href={`/classes/class-${classNumber}`}
                      className="card-hover p-6 text-center group"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center mx-auto mb-3 shadow-md`}>
                        <span className="text-white font-bold font-display text-lg">{classNumber}</span>
                      </div>
                      <div className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors text-sm">
                        Class {classNumber}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
