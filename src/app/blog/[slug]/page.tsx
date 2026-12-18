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
import { articleJsonLd, pageMetadata } from '@/lib/seo';
import { BLOG_AUTHOR, BLOG_POSTS, getPost } from '@/data/blog/posts';

interface PageProps { params: Promise<{ slug: string }> }

export const dynamicParams = false;
export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.description, path: `/blog/${post.slug}`, type: 'article', publishedTime: post.published });
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const more = BLOG_POSTS.filter((p) => p.slug !== post.slug && (p.category === post.category || p.related.some((r) => post.related.some((q) => q.href === r.href)))).slice(0, 3);

  return (
    <>
      <JsonLdScript data={articleJsonLd({ title: post.title, description: post.description, path, published: post.published, author: BLOG_AUTHOR, section: post.category })} />
      <Navbar />
      <main>
        <PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Study guides', href: '/blog' }, { label: post.category }]} badge={post.category} title={post.title} text={post.description} />
        <article className="section-padding">
          <div className="container-wide max-w-3xl">
            <p className="mb-6 text-sm text-slate-500">By {BLOG_AUTHOR} · <time dateTime={post.published}>{new Date(post.published).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time> · {post.readingMinutes} min read</p>
            <div className="mb-8 rounded-2xl border-l-4 border-brand-600 bg-brand-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Short answer</p>
              <p className="mt-1 text-slate-800">{post.answer}</p>
            </div>
            <div className="space-y-8">
              {post.sections.map((s) => (
                <section key={s.heading}>
                  <h2 className="font-display text-2xl font-bold text-slate-900">{s.heading}</h2>
                  {s.paragraphs?.map((p) => <p key={p} className="mt-3 leading-relaxed text-slate-700">{p}</p>)}
                  {s.bullets && <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                </section>
              ))}
            </div>
            {post.officialSource && (
              <p className="mt-8 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">Exam rules change each year. Confirm the latest details with the official source: <a className="font-semibold underline" href={post.officialSource.url} target="_blank" rel="noopener noreferrer">{post.officialSource.label}</a>.</p>
            )}
            <p className="mt-6 text-sm text-slate-500">This guide is general educational information, not a guarantee of any result. Related: {post.related.map((r, i) => (<span key={r.href}>{i > 0 && ', '}<Link href={r.href} className="font-semibold text-brand-700 underline">{r.label}</Link></span>))}.</p>
          </div>
        </article>
        <FaqBlock faqs={post.faqs} />
        <RelatedLinks title="Keep reading" links={more.map((m) => ({ label: m.title, href: `/blog/${m.slug}` }))} />
        <EnquiryCta />
      </main>
      <Footer />
    </>
  );
}
