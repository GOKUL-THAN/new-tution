import { T } from '@/components/site/SiteText';

export interface FaqItem {
  q: string;
  a: string;
}

/** Accordion-style FAQ block shared by the public pages. */
export default function FaqSection({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="container-wide max-w-4xl">
        <h2 className="mb-8 text-center text-3xl font-black text-[#182338]"><T>{title}</T></h2>
        <div className="gma-glass divide-y divide-slate-200/80 rounded-[var(--gma-radius-lg)] px-5 sm:px-7">
          {items.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer list-none text-base font-bold text-[#182338] marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  <T>{f.q}</T>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-[#2457A7] transition group-open:rotate-45" aria-hidden="true">+</span>
                </span>
              </summary>
              <p className="mt-3 pr-10 text-sm leading-7 text-[#667085]"><T>{f.a}</T></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
