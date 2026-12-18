import { faqJsonLd, type Faq } from '@/lib/seo';
import JsonLdScript from './JsonLd';

/** Visible FAQ plus matching FAQPage markup. The markup always mirrors what the page shows. */
export default function FaqBlock({ faqs, title = 'Frequently asked questions', id = 'faq' }: { faqs: Faq[]; title?: string; id?: string }) {
  if (!faqs.length) return null;
  return (
    <section id={id} className="section-padding" aria-labelledby={`${id}-title`}>
      <JsonLdScript data={faqJsonLd(faqs)} />
      <div className="container-wide max-w-3xl">
        <h2 id={`${id}-title`} className="section-title mb-6">{title}</h2>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                <span className="flex items-start justify-between gap-4">{f.q}<span aria-hidden="true" className="text-slate-400 transition group-open:rotate-45">+</span></span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
