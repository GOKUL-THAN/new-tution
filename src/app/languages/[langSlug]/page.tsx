import { T } from '@/components/site/SiteText';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DetailHero from '@/components/layout/DetailHero';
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

const LANG_GRADIENTS: Record<string, string> = {
  japanese: 'from-midnight-950 via-violet-800 to-purple-500',
  german: 'from-midnight-950 via-cyan-800 to-electric-500',
  french: 'from-midnight-950 via-amber-700 to-amber-500',
};

export default async function LanguageDetailPage({ params }: PageProps) {
  const { langSlug } = await params;
  const profile = getLanguageProfile(langSlug);
  if (!profile) notFound();
  const spokenIn = getLanguageRegion(profile.slug);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <DetailHero
          gradient={LANG_GRADIENTS[profile.slug] ?? 'from-midnight-950 via-violet-800 to-purple-500'}
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Languages', href: '/languages' }, { label: profile.name }]}
          badge={profile.nativeLabel}
          icon="globe"
          title={`${profile.name} language programme`}
          text={profile.intro}
          chips={[...(spokenIn ? [`Spoken in: ${spokenIn}`] : []), 'Reading', 'Writing', 'Listening', 'Speaking']}
          actions={[
            { label: 'Ask about classes', href: '/contact', accent: true, arrow: true },
            { label: 'View all languages', href: '/languages' },
          ]}
        />

        <LanguageDetailClient profile={profile} />
      </main>
      <Footer />
    </>
  );
}
