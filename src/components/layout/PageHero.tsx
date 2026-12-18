import Link from 'next/link';
import {
  Atom, BookOpen, Calendar, ChevronRight, Compass, GraduationCap, Globe,
  MessageCircle, Search, Stethoscope, Target, Trophy, type LucideIcon,
} from 'lucide-react';
import { T } from '@/components/site/SiteText';
import JsonLdScript from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';

const ICONS: Record<string, LucideIcon> = {
  atom: Atom,
  'book-open': BookOpen,
  calendar: Calendar,
  compass: Compass,
  'graduation-cap': GraduationCap,
  globe: Globe,
  'message-circle': MessageCircle,
  search: Search,
  stethoscope: Stethoscope,
  target: Target,
  trophy: Trophy,
};

export interface PageHeroAction {
  label: string;
  href: string;
  /** Gold button (primary) when true, glass outline button otherwise. */
  accent?: boolean;
  external?: boolean;
}

export interface PageHeroProps {
  crumbs: { label: string; href?: string }[];
  badge?: string;
  icon?: keyof typeof ICONS;
  title: string;
  text?: string;
  actions?: PageHeroAction[];
  stats?: { value: string; label: string }[];
}

const OUTLINE =
  'inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/15';

/** Shared dark page banner used at the top of every inner page. */
export default function PageHero({ crumbs, badge, icon, title, text, actions = [], stats = [] }: PageHeroProps) {
  const Icon = icon ? ICONS[icon] : undefined;
  return (
    <section className="gma-motion-enter relative overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,#050c26_0%,#102544_42%,#1e40af_72%,#9333ea_100%)] pt-28 text-white sm:pt-32">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,.22)_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border-[64px] border-white/[0.04]" />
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

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-3xl">
            {badge && (
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                {Icon && <Icon className="h-3.5 w-3.5" />}
                <T>{badge}</T>
              </div>
            )}
            <h1 className="text-balance text-4xl font-black leading-[1.08] sm:text-5xl lg:text-6xl"><T>{title}</T></h1>
            {text && (
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg"><T>{text}</T></p>
            )}
            {actions.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {actions.map((a) => {
                  const cls = a.accent ? 'gma-button-accent' : OUTLINE;
                  return a.external ? (
                    <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" className={cls}><T>{a.label}</T></a>
                  ) : (
                    <Link key={a.label} href={a.href} className={cls}><T>{a.label}</T></Link>
                  );
                })}
              </div>
            )}
          </div>

          {stats.length > 0 && (
            <div className="lg:min-w-[300px]">
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl bg-white/10 p-3">
                    <p className="text-lg font-black text-white"><T>{s.value}</T></p>
                    <p className="mt-1 text-xs font-semibold text-white/75"><T>{s.label}</T></p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
