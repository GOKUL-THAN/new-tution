import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Contact & Book a Free Demo Class — Global Minds Academy, Perumbakkam, Chennai',
  description: 'Contact Global Minds Academy on Perumbakkam Main Road, Chennai. Call, WhatsApp or send an enquiry to book a free demo class for school tuition, JEE or NEET coaching.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
