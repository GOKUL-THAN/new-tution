import { T } from '@/components/site/SiteText';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-brand-100 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-brand-600" aria-hidden="true" />
      </div>
      <h3 className="font-display font-bold text-gray-900 text-lg mb-2"><T>{title}</T></h3>
      <p className="text-gray-500 text-sm max-w-sm mb-6"><T>{description}</T></p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="btn-primary">
          <T>{actionLabel}</T>
        </Link>
      )}
    </div>
  );
}
