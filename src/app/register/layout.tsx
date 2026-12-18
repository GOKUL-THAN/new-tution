import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Create an account — Global Minds Academy',
  description: 'Student, parent and teacher access to Global Minds Academy.',
  path: '/register',
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
