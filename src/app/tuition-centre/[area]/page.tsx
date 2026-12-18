import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/layout/PageHero';
import FaqBlock from '@/components/seo/FaqBlock';
import EnquiryCta from '@/components/seo/EnquiryCta';
import RelatedLinks from '@/components/seo/RelatedLinks';
import { pageMetadata } from '@/lib/seo';
import { AREA_PAGES, getAreaPage } from '@/data/seo/areas';
import { SUBJECT_PAGES } from '@/data/seo/subjects';
import { getContact } from '@/lib/content/server';
import { CheckCircle2, MapPin } from 'lucide-react';

interface PageProps { params: Promise<{ area: string }> }

export const dynamicParams = false;
export function generateStaticParams() {
  return AREA_PAGES.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = getAreaPage((await params).area);
  if (!page) return {};
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: `/tuition-centre/${page.slug}` });
}

export default async function AreaPage({ params }: PageProps) {
  const page = getAreaPage((await params).area);
  if (!page) notFound();
  const contact = await getContact();

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Areas we serve', href: '/areas-we-serve' }, { label: page.name }]}
          badge="Local tuition and coaching"
          title={page.h1}
          text={page.lead}
          actions={[{ label: 'Book a free demo class', href: '/contact', accent: true }, { label: 'Get directions', href: contact.mapUrl, external: true }]}
        />
        <section className="section-padding">
          <div className="container-wide max-w-4xl space-y-10">
            <p className="text-lg leading-relaxed text-slate-700">{page.context}</p>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="section-title mb-3 flex items-center gap-2"><MapPin className="h-6 w-6 text-brand-600" aria-hidden="true" />Where to find us</h2>
              <address className="not-italic text-slate-700">
                <strong>{contact.address}</strong><br />
                {contact.hours}<br />
                Phone / WhatsApp: {contact.phone}
              </address>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-700">
                {page.reach.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>

            <div>
              <h2 className="section-title mb-4">What students from {page.name} can join</h2>
              <ul className="space-y-2">
                {page.suits.map((s) => <li key={s} className="flex gap-3 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />{s}</li>)}
              </ul>
              <p className="mt-4 text-slate-600">All batches are limited to 15 students and are taught in English and Tamil. See <Link href="/batches" className="font-semibold text-brand-700 underline">batches and fees</Link> for the current schedule, or read how <Link href="/admissions" className="font-semibold text-brand-700 underline">admissions</Link> work.</p>
            </div>
          </div>
        </section>
        <FaqBlock faqs={page.faqs} title={`Tuition near ${page.name} — questions answered`} />
        <RelatedLinks links={[
          ...SUBJECT_PAGES.map((s) => ({ label: `${s.name} tuition`, href: `/tuition/${s.slug}` })),
          { label: 'JEE coaching', href: '/jee' }, { label: 'NEET coaching', href: '/neet' },
          { label: 'All areas we serve', href: '/areas-we-serve' },
        ]} />
        <EnquiryCta topic={`tuition for a student in ${page.name}`} />
      </main>
      <Footer />
    </>
  );
}
