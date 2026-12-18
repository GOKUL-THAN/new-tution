import { BarChart3, BookOpen, ClipboardCheck, Clock, FileText, Stethoscope, Target, Zap, type LucideIcon } from 'lucide-react';
import { T } from '@/components/site/SiteText';

const ICONS: Record<string, LucideIcon> = {
  target: Target,
  'book-open': BookOpen,
  'file-text': FileText,
  clock: Clock,
  zap: Zap,
  'bar-chart3': BarChart3,
  stethoscope: Stethoscope,
  'clipboard-check': ClipboardCheck,
};

export interface Benefit {
  icon: keyof typeof ICONS;
  title: string;
  text: string;
}

/** "How the programme supports learning" card row used on exam pages. */
export default function BenefitCards({
  eyebrow = 'Programme benefits',
  title = 'How the programme supports learning',
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: Benefit[];
}) {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-electric-600"><T>{eyebrow}</T></p>
          <h2 className="text-3xl font-black text-midnight-900 sm:text-4xl"><T>{title}</T></h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((b) => {
            const Icon = ICONS[b.icon] ?? Target;
            return (
              <article key={b.title} className="gma-surface-hover p-5 sm:p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-600 to-cyan-400 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-black text-midnight-900"><T>{b.title}</T></h3>
                <p className="mt-2 text-sm leading-6 text-slate-600"><T>{b.text}</T></p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
