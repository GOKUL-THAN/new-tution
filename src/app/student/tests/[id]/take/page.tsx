import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import CBTExamClient from './CBTExamClient';

export const dynamic = 'force-dynamic';

export default async function TakeTestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  const { id } = await params;

  return (
    <div className="max-w-6xl">
      <CBTExamClient testId={id} />
    </div>
  );
}
