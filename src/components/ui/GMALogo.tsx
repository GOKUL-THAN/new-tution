import Image from 'next/image';
import Link from 'next/link';

interface GMALogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
  href?: string;
  dark?: boolean;
}

const sizes = {
  sm: { img: 32, titleClass: 'text-sm', subClass: 'text-[9px]' },
  md: { img: 42, titleClass: 'text-base', subClass: 'text-[10px]' },
  lg: { img: 56, titleClass: 'text-xl', subClass: 'text-xs' },
};

export default function GMALogo({
  size = 'md',
  showTagline = true,
  className = '',
  href = '/',
  dark = false,
}: GMALogoProps) {
  const { img, titleClass, subClass } = sizes[size];
  const titleCol = dark ? 'text-white' : 'text-brand-800';
  const subCol = dark ? 'text-accent-300' : 'text-accent-600';

  const content = (
    <span className={`flex items-center gap-2.5 group ${className}`}>
      <Image
        src="/logo-new.png"
        alt="Global Minds Academy Logo"
        width={Math.round(img * 4)}
        height={img}
        className="flex-shrink-0"
        priority
      />
    </span>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}
