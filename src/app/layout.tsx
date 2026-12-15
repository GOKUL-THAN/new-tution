import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import Providers from '@/components/providers/Providers';
import SiteVisualTheme from '@/components/layout/SiteVisualTheme';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${display.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/logo-new.png" type="image/png" />
        <meta name="theme-color" content="#102A43" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="GMA" />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Providers>
          <SiteVisualTheme>{children}</SiteVisualTheme>
        </Providers>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && 'serviceWorker' in navigator && '${process.env.NODE_ENV}' === 'production') {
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
