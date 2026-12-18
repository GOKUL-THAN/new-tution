import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Sign in — Global Minds Academy',
  description: 'Student, parent and teacher access to Global Minds Academy.',
  path: '/login',
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
