import Link from 'next/link';

export interface RelatedLink { label: string; href: string; note?: string }

/** Internal-linking block: plain, crawlable anchors with descriptive text. */
export default function RelatedLinks({ title = 'Related pages', links }: { title?: string; links: RelatedLink[] }) {
  if (!links.length) return null;
  return (
    <section className="section-padding" aria-label={title}>
      <div className="container-wide max-w-5xl">
        <h2 className="section-title mb-6">{title}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block h-full rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-400 hover:shadow-sm">
                <span className="font-semibold text-slate-900">{l.label}</span>
                {l.note && <span className="mt-1 block text-sm text-slate-600">{l.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
