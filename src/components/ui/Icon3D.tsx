import type { LucideIcon } from 'lucide-react';
import Image from 'next/image';

export type Icon3DTone = 'teal' | 'amber' | 'violet' | 'emerald' | 'blue' | 'rose' | 'indigo' | 'orange';

const TONE_MAP: Record<Icon3DTone, string> = {
  teal: 'from-teal-400 via-teal-600 to-brand-800 shadow-teal-600/35',
  amber: 'from-amber-300 via-amber-500 to-orange-600 shadow-amber-500/35',
  violet: 'from-violet-400 via-purple-600 to-indigo-800 shadow-purple-600/35',
  emerald: 'from-emerald-400 via-emerald-600 to-green-800 shadow-emerald-600/35',
  blue: 'from-sky-400 via-blue-600 to-indigo-800 shadow-blue-600/35',
  rose: 'from-rose-400 via-pink-600 to-rose-800 shadow-rose-600/35',
  indigo: 'from-indigo-400 via-indigo-600 to-slate-900 shadow-indigo-600/35',
  orange: 'from-orange-400 via-orange-600 to-red-700 shadow-orange-600/35',
};

interface Icon3DProps {
  icon: LucideIcon;
  tone?: Icon3DTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  imageSrc?: string;
}

export default function Icon3D({
  icon: Icon,
  tone = 'teal',
  size = 'md',
  className = '',
  imageSrc,
}: Icon3DProps) {
  const dims =
    size === 'sm'
      ? 'h-9 w-9 rounded-xl'
      : size === 'lg'
      ? 'h-14 w-14 rounded-2xl'
      : 'h-12 w-12 rounded-2xl';
  const iconDims =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-7 w-7' : 'h-6 w-6';

  return (
    <span
      className={`icon-3d relative inline-flex shrink-0 items-center justify-center bg-gradient-to-br ${TONE_MAP[tone]} text-white shadow-lg ring-1 ring-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${dims} ${className}`}
    >
      <span className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-t-xl bg-gradient-to-b from-white/45 to-transparent" />
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          width={48}
          height={48}
          unoptimized
          className={`relative z-10 object-contain drop-shadow-md ${size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8'}`}
        />
      ) : (
        <Icon className={`relative z-10 drop-shadow-sm ${iconDims}`} />
      )}
    </span>
  );
}
