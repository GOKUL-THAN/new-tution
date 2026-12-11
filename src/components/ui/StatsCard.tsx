import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';
import Icon3D, { type Icon3DTone } from '@/components/ui/Icon3D';

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: number; // positive = up, negative = down
  tone?: Icon3DTone;
  imageSrc?: string;
}

export default function StatsCard({
  icon: Icon,
  label,
  value,
  trend,
  tone = 'teal',
  imageSrc,
}: StatsCardProps) {
  const isPositive = trend !== undefined && trend >= 0;

  return (
    <div className="card p-5">
      <Icon3D icon={Icon} tone={tone} size="sm" className="mb-3" imageSrc={imageSrc} />
      <p className="text-2xl font-display font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
      {trend !== undefined && (
        <div
          className={clsx(
            'flex items-center gap-1 text-xs font-medium mt-2',
            isPositive ? 'text-success-600' : 'text-danger-600',
          )}
        >
          {isPositive ? (
            <TrendingUp className="w-3 h-3" aria-hidden="true" />
          ) : (
            <TrendingDown className="w-3 h-3" aria-hidden="true" />
          )}
          <span>
            {isPositive ? '+' : ''}
            {trend}%
          </span>
        </div>
      )}
    </div>
  );
}
