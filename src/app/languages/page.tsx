import { T } from '@/components/site/SiteText';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LanguageHubClient from '@/components/languages/LanguageHubClient';
import { Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Language Learning Hub — Japanese, German & French',
  description:
    'Interactive Japanese, German, and French learning across Beginner, Intermediate, and Advanced levels at Global Minds Academy.',
};

export default function LanguagesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <section className="bg-gradient-to-b from-slate-50 via-teal-50/30 to-white pt-32 pb-16 border-b border-slate-200/80">
          <div className="container-wide">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold mb-4">
                <Globe className="w-4 h-4 text-teal-600" />
                <T>日本語 · Deutsch · Français</T>
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
                <T>Language</T>{' '}<span className="text-brand-700"><T>Learning Hub</T></span>
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                <T>Master school board languages and international certifications (JLPT, Goethe/DSD, DELF) with structured grammar, vocabulary, audio pronunciation, and guided speaking practice.</T>
              </p>
            </div>
          </div>
        </section>

        <LanguageHubClient />
      </main>
      <Footer />
    </>
  );
}
