'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Fades sections in as they scroll into view. Content stays visible if scripts do not run. */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('reveal-in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -60px' });

    document.querySelectorAll('main section').forEach((section) => {
      if (section.getBoundingClientRect().top < window.innerHeight) return;
      section.classList.add('reveal');
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
