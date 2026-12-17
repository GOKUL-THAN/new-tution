import { T } from '@/components/site/SiteText';
import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PremiumHomePage from '@/components/home/PremiumHomePage';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ConnectSection from '@/components/home/ConnectSection';
import CTASection from '@/components/home/CTASection';
import type { ContactDetails } from '@/lib/content/schema';
import prisma from '@/lib/db';
import { getContact, getContent } from '@/lib/content/server';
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

const organizationJsonLd = (contact: ContactDetails) => ({
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Global Minds Academy',
  url: BASE_URL,
  logo: `${BASE_URL}/logo-new.png`,
  telephone: contact.phone,
  email: contact.email,
  description: 'Expert tuition for Classes 6-12 and JEE/NEET preparation in Perumbakkam, Chennai.',
  address: { '@type': 'PostalAddress', streetAddress: contact.address, addressCountry: 'IN' },
});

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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(await getContact())).replace(/</g, '\\u003c') }} />
      <Navbar />
      <main>
        {announcement && (
          <div className="bg-brand-700 text-white pt-20 pb-2.5 px-4 text-center text-xs sm:text-sm">
            <div className="container-wide flex flex-wrap items-center justify-center gap-2">
              <Megaphone className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="font-semibold"><T>{announcement.title}</T></span>
              {announcement.body && <span className="text-white/85"><T>{announcement.body}</T></span>}
              {announcement.ctaHref && (
                <Link href={announcement.ctaHref} className="underline font-bold text-amber-200 hover:text-white ml-1">
                  <T>{announcement.ctaLabel || 'Learn more'}</T> &rarr;
                </Link>
              )}
            </div>
          </div>
        )}
        <PremiumHomePage />
        <TestimonialsSection ratings={await getContent('home.ratings')} />
        <ConnectSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}