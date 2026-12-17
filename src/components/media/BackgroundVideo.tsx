'use client';

import { useEffect, useRef } from 'react';

/** Muted looping background clip. Phones, data-saver and reduced-motion visitors see the poster only. */
export default function BackgroundVideo({ id, res = 720, className = '' }: { id: string; res?: 360 | 720; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || saveData || window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches) return;

    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return video.pause();
      if (!video.src) video.src = `/media/videos/${id}-${res}.mp4`;
      video.play().catch(() => {});
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [id, res]);

  return (
    <video
      ref={ref}
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${className}`}
      poster={`/media/videos/${id}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
