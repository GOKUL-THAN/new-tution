import Link from 'next/link';
import { ArrowRight, ChevronRight, GraduationCap, Globe, Atom, Target, type LucideIcon } from 'lucide-react';
import { T } from '@/components/site/SiteText';
import JsonLdScript from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';

const ICONS: Record<string, LucideIcon> = {
  'graduation-cap': GraduationCap,
  globe: Globe,
  atom: Atom,
  target: Target,
};

export interface DetailHeroProps {
  /** Tailwind gradient stops, e.g. "from-midnight-950 via-electric-700 to-electric-500". */
  gradient?: string;
  crumbs: { label: string; href?: string }[];
  badge: string;
  icon?: keyof typeof ICONS;
  title: string;
  text?: string;
  chips?: string[];
  actions?: { label: string; href: string; accent?: boolean; external?: boolean; arrow?: boolean }[];
}

/** Gradient banner used on board, exam and language detail pages. */
export default function DetailHero({
  gradient = 'from-midnight-950 via-electric-700 to-electric-500',
  crumbs, badge, icon = 'graduation-cap', title, text, chips = [], actions = [],
}: DetailHeroProps) {
  const Icon = ICONS[icon] ?? GraduationCap;
  return (
    <section className={`relative isolate overflow-hidden bg-gradient-to-br ${gradient} pt-28 text-white sm:pt-32`}>
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,.28)_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[70px] border-white/[0.055]" />
      <div className="container-wide relative z-10 pb-14 sm:pb-18 lg:pb-20">
        <JsonLdScript data={breadcrumbJsonLd(crumbs)} />
        <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-white/70">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5">
              {c.href ? (
                <Link href={c.href} className="transition hover:text-white"><T>{c.label}</T></Link>
              ) : (
                <span className="text-white"><T>{c.label}</T></span>
              )}
              {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3" />}
            </span>
          ))}
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)]">
          <div className="gma-motion-enter max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] backdrop-blur-xl">
              <Icon className="h-3.5 w-3.5" />
              <T>{badge}</T>
            </div>
            <h1 className="text-balance text-4xl font-black leading-[1.08] sm:text-5xl lg:text-6xl"><T>{title}</T></h1>
            {text && <p className="mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg"><T>{text}</T></p>}
            {chips.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2">
                {chips.map((c) => (
                  <span key={c} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90"><T>{c}</T></span>
                ))}
              </div>
            )}
            {actions.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {actions.map((a, i) => {
                  const cls = a.accent
                    ? 'gma-button-accent'
                    : `gma-button-secondary border-white/20 ${i === 1 ? 'bg-white/10' : 'bg-white/[0.06]'} text-white shadow-none hover:border-white/40 hover:bg-white/15`;
                  const body = (<><T>{a.label}</T>{a.arrow && <ArrowRight className="h-4 w-4" />}</>);
                  return a.external ? (
                    <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
                  ) : (
                    <Link key={a.label} href={a.href} className={cls}>{body}</Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="relative hidden min-h-[300px] items-center justify-center lg:flex" aria-hidden="true">
            <div className="absolute h-64 w-64 rotate-12 rounded-[3.5rem] border border-white/15 bg-white/[0.07] shadow-[0_36px_90px_rgba(5,12,38,0.38)] backdrop-blur-xl" />
            <div className="relative flex h-36 w-36 items-center justify-center rounded-[3rem] border border-cyan-300/20 bg-white/[0.09] shadow-2xl">
              <Icon className="h-16 w-16 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
