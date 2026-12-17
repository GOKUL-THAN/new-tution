import { T } from '@/components/site/SiteText';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LanguageDetailClient from '@/components/languages/LanguageDetailClient';
import { LANGUAGE_PROFILES, getLanguageProfile } from '@/data/languages';
import { getLanguageRegion } from '@/data/language-regions';
import { Globe } from 'lucide-react';

interface PageProps {
  params: Promise<{ langSlug: string }>;
}

export function generateStaticParams() {
  return LANGUAGE_PROFILES.map((l) => ({ langSlug: l.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { langSlug } = await params;
  const profile = getLanguageProfile(langSlug);
  if (!profile) return { title: 'Language Not Found' };
  return {
    title: `${profile.name} Language Programme`,
    description: profile.tagline,
  };
}

export default async function LanguageDetailPage({ params }: PageProps) {
  const { langSlug } = await params;
  const profile = getLanguageProfile(langSlug);
  if (!profile) notFound();
  const spokenIn = getLanguageRegion(profile.slug);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <section className="bg-gradient-to-b from-slate-50 via-teal-50/30 to-white pt-32 pb-12 border-b border-slate-200/80">
          <div className="container-wide">
            <nav className="flex items-center gap-2 text-xs text-slate-500 mb-5 font-medium" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-slate-900"><T>Home</T></Link>
              <span>/</span>
              <Link href="/languages" className="hover:text-slate-900"><T>Languages</T></Link>
              <span>/</span>
              <span className="text-slate-900 font-semibold"><T>{profile.name}</T></span>
            </nav>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold mb-4">
              <Globe className="w-4 h-4 text-teal-600" />
              <T>{profile.nativeLabel}</T>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 tracking-tight mb-3">
              <T>{profile.name}</T> <span className="text-brand-700"><T>Programme</T></span>
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl leading-relaxed"><T>{profile.intro}</T></p>
            {spokenIn && (
              <p className="mt-3 text-sm text-slate-500">
                <T>Commonly spoken in:</T>{' '}<T>{spokenIn}</T>.
              </p>
            )}
          </div>
        </section>

        <LanguageDetailClient profile={profile} />
      </main>
      <Footer />
    </>
  );
}
