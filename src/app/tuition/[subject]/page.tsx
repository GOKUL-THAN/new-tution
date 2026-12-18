import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/layout/PageHero';
import JsonLdScript from '@/components/seo/JsonLd';
import FaqBlock from '@/components/seo/FaqBlock';
import EnquiryCta from '@/components/seo/EnquiryCta';
import RelatedLinks from '@/components/seo/RelatedLinks';
import { courseJsonLd, pageMetadata } from '@/lib/seo';
import { BLOG_POSTS } from '@/data/blog/posts';
import { SUBJECT_PAGES, getSubjectPage } from '@/data/seo/subjects';
import { CheckCircle2 } from 'lucide-react';

interface PageProps { params: Promise<{ subject: string }> }

export const dynamicParams = false;
export function generateStaticParams() {
  return SUBJECT_PAGES.map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = getSubjectPage((await params).subject);
  if (!page) return {};
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: `/tuition/${page.slug}` });
}

export default async function SubjectTuitionPage({ params }: PageProps) {
  const page = getSubjectPage((await params).subject);
  if (!page) notFound();
  const path = `/tuition/${page.slug}`;
  const articles = BLOG_POSTS.filter((p) => p.related.some((r) => r.href === path)).slice(0, 3);
  const others = SUBJECT_PAGES.filter((s) => s.slug !== page.slug);

  return (
    <>
      <JsonLdScript data={courseJsonLd({ name: `${page.name} tuition in Chennai`, description: page.metaDescription, path, audience: page.levels.map((l) => l.classes).join(', '), teaches: page.levels.flatMap((l) => l.topics.slice(0, 2)) })} />
      <Navbar />
      <main>
        <PageHero
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Subjects', href: '/subjects' }, { label: `${page.name} tuition` }]}
          badge="Perumbakkam, Chennai"
          title={page.h1}
          text={page.lead}
          actions={[{ label: 'Book a free demo class', href: '/contact', accent: true }, { label: 'View batches and fees', href: '/batches' }]}
        />

        <section className="section-padding">
          <div className="container-wide max-w-5xl space-y-12">
            <div>
              <h2 className="section-title mb-4">Who this {page.short} tuition is for</h2>
              <ul className="space-y-2">
                {page.whoFor.map((w) => (
                  <li key={w} className="flex gap-3 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />{w}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="section-title mb-6">{page.name} programmes by class</h2>
              <div className="grid gap-5 md:grid-cols-3">
                {page.levels.map((l) => (
                  <article key={l.level} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h3 className="font-display text-lg font-bold text-slate-900">{l.level}</h3>
                    <p className="text-sm font-semibold text-brand-700">{l.classes}</p>
                    <p className="mt-2 text-sm text-slate-600">{l.focus}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                      {l.topics.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="section-title mb-4">How we teach {page.short}</h2>
              <ol className="list-decimal space-y-2 pl-6 text-slate-700">
                {page.method.map((m) => <li key={m}>{m}</li>)}
              </ol>
              <p className="mt-4 text-slate-600"><strong>Boards covered:</strong> {page.boards} Batches have at most 15 students and classes are taught in English and Tamil, offline at Perumbakkam and as live online classes.</p>
            </div>

            <div>
              <h2 className="section-title mb-3">Teachers</h2>
              <p className="text-slate-700">Our faculty profiles, with each teacher&apos;s qualifications and experience, are on the <Link href="/teachers" className="font-semibold text-brand-700 underline">faculty page</Link>. We recommend attending a demo class to see the teaching style before you decide.</p>
            </div>

            <div>
              <h2 className="section-title mb-4">Exams and boards linked to {page.short}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {page.exams.map((e) => (
                  <li key={e.href}><Link href={e.href} className="block rounded-xl border border-slate-200 p-4 hover:border-brand-400"><span className="font-semibold">{e.label}</span><span className="block text-sm text-slate-600">{e.note}</span></Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <FaqBlock faqs={page.faqs} title={`${page.name} tuition — frequently asked questions`} />
        <RelatedLinks title="Explore more" links={[
          ...articles.map((a) => ({ label: a.title, href: `/blog/${a.slug}`, note: 'Study guide' })),
          ...others.map((s) => ({ label: `${s.name} tuition`, href: `/tuition/${s.slug}` })),
          { label: 'Areas we serve around Perumbakkam', href: '/areas-we-serve' },
        ]} />
        <EnquiryCta topic={`${page.name} tuition`} heading={`Book a free ${page.short} demo class`} />
      </main>
      <Footer />
    </>
  );
}
