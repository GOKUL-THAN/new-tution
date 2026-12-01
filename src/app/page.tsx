import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import CourseDiscoverySection from '@/components/home/CourseDiscoverySection';
import BoardsSection from '@/components/home/BoardsSection';
import ClassesSection from '@/components/home/ClassesSection';
import HomeLearningPathsSection from '@/components/home/HomeLearningPathsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ConnectSection from '@/components/home/ConnectSection';
import CTASection from '@/components/home/CTASection';

export const metadata: Metadata = {
  title: {
    absolute: 'Global Minds Academy — Build Skills | Own the Future | Classes 6–12, JEE & NEET',
  },
  description:
    'Global Minds Academy in Perumbakkam, Chennai, offers learning pathways for Classes 6–12, JEE Main, JEE Advanced, and NEET UG, with information about boards, courses, and study resources.',
  keywords: [
    'Global Minds Academy', 'tuition Chennai', 'JEE coaching Tamil Nadu',
    'NEET preparation Chennai', 'CBSE tuition', 'ICSE coaching', 'Cambridge IGCSE',
    'IGCSE', 'online learning India', 'Classes 6-12', 'mock tests JEE NEET',
    'Perumbakkam tuition', 'entrance exam preparation',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Global Minds Academy',
    title: 'Global Minds Academy — Build Skills | Own the Future',
    description: 'Expert education for Classes 6–12, JEE & NEET. Perumbakkam, Chennai, Tamil Nadu.',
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
  description:
    'Learning pathways and study resources for Classes 6–12, JEE Main, JEE Advanced, and NEET UG.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Perumbakkam',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://globalmindsacademy.in',
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <CourseDiscoverySection />
        <HomeLearningPathsSection />
        <BoardsSection />
        <ClassesSection />
        <ConnectSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
