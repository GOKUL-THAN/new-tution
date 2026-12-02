import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import Providers from '@/components/providers/Providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Global Minds Academy — JEE & NEET Preparation',
    template: '%s | Global Minds Academy',
  },
  description:
    'Entrance-exam preparation for JEE Main, JEE Advanced, and NEET UG, with live classes and personalised support.',
  keywords: [
    'education', 'coaching', 'JEE preparation', 'NEET preparation',
    'online learning', 'mock tests', 'entrance exam',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Global Minds Academy',
    title: 'Global Minds Academy — JEE & NEET Preparation',
    description: 'Comprehensive education platform for Indian students.',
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
    <html lang="en" className={`scroll-smooth ${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/logo-new.png" type="image/png" />
        <meta name="theme-color" content="#0F4C5C" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="GMA" />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Providers>
          {children}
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
