'use client';

import { usePathname } from 'next/navigation';

/** The home page already has its own photo strip, so the footer skips it there. */
export default function FooterStrip({ children }: { children: React.ReactNode }) {
  return usePathname() === '/' ? null : <>{children}</>;
}
