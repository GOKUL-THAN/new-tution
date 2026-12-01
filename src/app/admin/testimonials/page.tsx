import TestimonialManager from '@/components/admin/TestimonialManager';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Student Testimonials — Admin',
  robots: { index: false, follow: false },
};

export default async function AdminTestimonialsPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  if (user.role === 'FINANCE_ADMIN') redirect('/admin');

  return <TestimonialManager />;
}
