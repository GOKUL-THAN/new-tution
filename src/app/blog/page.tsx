import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/layout/PageHero';
import EnquiryCta from '@/components/seo/EnquiryCta';
import { pageMetadata } from '@/lib/seo';
import { BLOG_POSTS } from '@/data/blog/posts';

export const metadata: Metadata = pageMetadata({
  title: 'Study Guides for CBSE, IB, IGCSE, JEE & NEET — Global Minds Academy Blog',
  description: 'Free study guides from Global Minds Academy, Chennai: curriculum comparisons, board-exam plans, JEE and NEET preparation strategy, and how to choose a tuition centre.',
  path: '/blog',
});

export default function BlogIndex() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          crumbs={[{ label: 'Home', href: '/' }, { label: 'Study guides' }]}
          badge="Free resources"
          title="Study guides for students and parents"
          text="Practical, exam-aware guidance on boards, JEE, NEET and choosing a tuition centre, written by our academic team."
        />
        <section className="section-padding">
          <div className="container-wide max-w-5xl">
            <ul className="grid gap-5 md:grid-cols-2">
              {BLOG_POSTS.map((p) => (
                <li key={p.slug}>
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-400 hover:shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-700">{p.category} · {p.readingMinutes} min read</p>
                    <h2 className="mt-2 font-display text-xl font-bold text-slate-900"><Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link></h2>
                    <p className="mt-2 text-sm text-slate-600">{p.description}</p>
                    <time dateTime={p.published} className="mt-3 block text-xs text-slate-400">{new Date(p.published).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <EnquiryCta />
      </main>
      <Footer />
    </>
  );
}
