import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { blogPosts } from '@/data/blogPosts';

interface BlogArticlePageProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogArticlePageProps): Metadata {
  const post = blogPosts.find((article) => article.slug === params.slug);
  if (!post) return { title: 'Article Not Found ÔÇö Global Minds Academy' };

  return {
    title: `${post.title} | Global Minds Academy`,
    description: post.excerpt,
  };
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  const post = blogPosts.find((article) => article.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main>
        <section className={`bg-gradient-to-br ${post.color} pt-32 pb-16 text-white`}>
          <div className="container-wide max-w-4xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white mb-8">
              <span aria-hidden="true">ÔåÉ</span> All articles
            </Link>
            <div className="mb-4">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                {post.category}
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-black leading-tight mb-5">
              {post.title}
            </h1>
            <p className="text-lg text-white/85 leading-relaxed max-w-3xl">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/75">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </section>

        <article className="section-padding">
          <div className="container-wide max-w-3xl">
            <div className="space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mb-3">
                    {section.heading}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{section.body}</p>
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="font-display font-bold text-slate-900 text-lg mb-2">
                Continue exploring
              </h2>
              <p className="text-sm text-slate-600 mb-5">
                For exam schedules, eligibility, and other time-sensitive information, check the relevant official source.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href={post.relatedHref} className="btn-primary">
                  {post.relatedLabel}
                </Link>
                <Link href="/contact" className="btn-secondary">Contact the academy</Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
