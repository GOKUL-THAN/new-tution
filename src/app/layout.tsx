import type { Metadata } from 'next';
import { Manrope, Outfit } from 'next/font/google';
import Providers from '@/components/providers/Providers';
import SiteVisualTheme from '@/components/layout/SiteVisualTheme';
import { ContactProvider } from '@/components/site/SiteContact';
import { TextProvider } from '@/components/site/SiteText';
import { getContact, getContent, getTextOverrides } from '@/lib/content/server';
import './globals.css';

const body = Manrope({ subsets: ['latin'], variable: '--f-body', display: 'swap' });
const heading = Outfit({ subsets: ['latin'], variable: '--f-head', display: 'swap' });

// Admin saves refresh pages at once; this is the fallback refresh interval.
export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    default: 'Global Minds Academy — School Tuition, JEE, NEET & Languages',
    template: '%s | Global Minds Academy',
  },
  description:
    'School tuition for Classes 6–12 across CBSE, IB, and Cambridge IGCSE, plus JEE, NEET, entrance exams, and language learning in Perumbakkam, Chennai.',
  keywords: [
    'education', 'coaching', 'JEE preparation', 'NEET preparation',
    'CBSE tuition', 'IB tuition', 'IGCSE tuition', 'language learning',
    'online learning', 'mock tests', 'entrance exam',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Global Minds Academy',
    title: 'Global Minds Academy — School Tuition, JEE, NEET & Languages',
    description:
      'School tuition, exam preparation, and language learning in Perumbakkam, Chennai.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo-new.png',
    apple: '/logo.png',
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  alternates: {
    canonical: './',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [contact, overrides, interests] = await Promise.all([getContact(), getTextOverrides(), getContent('forms.interests')]);

  return (
    <html lang="en" className={`scroll-smooth ${body.variable} ${heading.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/logo-new.png" type="image/png" />
        <meta name="theme-color" content="#102A43" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="GMA" />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <ContactProvider contact={contact} interests={interests.map((item) => item.name)}>
          <TextProvider overrides={overrides}>
            <Providers>
              <SiteVisualTheme>{children}</SiteVisualTheme>
            </Providers>
          </TextProvider>
        </ContactProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && 'serviceWorker' in navigator && !window.location.hostname.startsWith('admin.') && '${process.env.NODE_ENV}' === 'production') {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function() {});
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
