import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PremiumHomePage from '@/components/home/PremiumHomePage';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ConnectSection from '@/components/home/ConnectSection';
import CTASection from '@/components/home/CTASection';
import prisma from '@/lib/db';
import { Megaphone } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Global Minds Academy — Build Skills | Own the Future | JEE & NEET' },
  description: 'Global Minds Academy in Perumbakkam, Chennai. Expert tuition for Classes 6-12 (CBSE, IB, IGCSE) and JEE Main, JEE Advanced, NEET UG preparation.',
  keywords: ['Global Minds Academy', 'tuition Chennai', 'JEE coaching Tamil Nadu', 'NEET preparation Chennai', 'CBSE tuition Perumbakkam', 'IB tuition Chennai', 'IGCSE tuition Chennai', 'entrance exam preparation', 'Perumbakkam tuition'],
  openGraph: {
    type: 'website', locale: 'en_IN', siteName: 'Global Minds Academy',
    title: 'Global Minds Academy — Build Skills | Own the Future',
    description: 'School tuition, JEE, NEET, and competitive exam preparation in Perumbakkam, Chennai.',
    url: process.env.NEXT_PUBLIC_APP_URL,
  },
};

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Global Minds Academy',
  url: BASE_URL,
  logo: `${BASE_URL}/logo-new.png`,
  telephone: '+91-95974-37333',
  email: 'globalminds.learn@gmail.com',
  description: 'Expert tuition for Classes 6-12 and JEE/NEET preparation in Perumbakkam, Chennai.',
  address: { '@type': 'PostalAddress', streetAddress: 'Perumbakkam Main Road', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
};

export default async function HomePage() {
  let announcement: { title: string; body?: string; ctaHref?: string; ctaLabel?: string } | null = null;
  try {
    const cms = await prisma.cmsContent.findFirst({
      where: { sectionKey: 'HOME_ANNOUNCEMENT', status: 'PUBLISHED' },
      orderBy: { updatedAt: 'desc' },
    });
    if (cms) {
      const val = cms.content as { body?: string; ctaHref?: string; ctaLabel?: string };
      announcement = { title: cms.title, body: val?.body, ctaHref: val?.ctaHref, ctaLabel: val?.ctaLabel };
    }
  } catch { /* non-fatal */ }

  let faculty: {
    name: string;
    qualification: string | null;
    subjects: string[];
    experience: string | null;
    imageUrl: string | null;
  }[] = [];

  try {
    const profiles = await prisma.teacherProfile.findMany({
      where: { showOnWebsite: true, isVerified: true },
      include: { user: { select: { firstName: true, lastName: true, avatarUrl: true } } },
      orderBy: { displayOrder: 'asc' },
      take: 3,
    });
    faculty = profiles.map((profile) => ({
      name: [profile.user.firstName, profile.user.lastName].filter(Boolean).join(' '),
      qualification: profile.qualification,
      subjects: profile.subjects,
      experience: profile.experience,
      imageUrl: profile.user.avatarUrl,
    }));
  } catch { /* non-fatal */ }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <Navbar />
      <main>
        {announcement && (
          <div className="bg-brand-700 text-white pt-20 pb-2.5 px-4 text-center text-xs sm:text-sm">
            <div className="container-wide flex flex-wrap items-center justify-center gap-2">
              <Megaphone className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="font-semibold">{announcement.title}</span>
              {announcement.body && <span className="text-white/85">{announcement.body}</span>}
              {announcement.ctaHref && (
                <Link href={announcement.ctaHref} className="underline font-bold text-amber-200 hover:text-white ml-1">
                  {announcement.ctaLabel || 'Learn more'} &rarr;
                </Link>
              )}
            </div>
          </div>
        )}
        <PremiumHomePage faculty={faculty} />
        <TestimonialsSection />
        <ConnectSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}