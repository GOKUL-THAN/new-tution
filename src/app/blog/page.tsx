import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, Clock, Tag, BookOpen, ExternalLink } from 'lucide-react';
import { blogPosts as posts } from '@/data/blogPosts';

export const metadata: Metadata = {
  title: 'Blog ÔÇö Study Tips, Exam Updates & Career Guidance | Global Minds Academy',
  description:
    'Study tips, JEE/NEET exam updates, board exam strategies, career guidance, and education news from Global Minds Academy.',
};

const categories = [
  { name: 'All', count: posts.length },
  { name: 'JEE', count: posts.filter(p => p.category === 'JEE').length },
  { name: 'NEET', count: posts.filter(p => p.category === 'NEET').length },
  { name: 'Study Strategy', count: posts.filter(p => p.category === 'Study Strategy').length },
  { name: 'Olympiads', count: posts.filter(p => p.category === 'Olympiads').length },
  { name: 'For Parents', count: posts.filter(p => p.category === 'For Parents').length },
];

interface BlogPageProps {
  searchParams: { category?: string | string[] };
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  const requestedCategory = typeof searchParams.category === 'string' ? searchParams.category : 'All';
  const activeCategory = categories.some((category) => category.name === requestedCategory)
    ? requestedCategory
    : 'All';
  const visiblePosts = activeCategory === 'All'
    ? posts
    : posts.filter((post) => post.category === activeCategory);
  const featuredPosts = visiblePosts.filter((post) => post.featured);
  const regularPosts = visiblePosts.filter((post) => !post.featured);
  return (
    <>
      <Navbar />
      <main>
        {/* Hero ÔÇö Premium Light Theme */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-16 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="container-wide relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-5 shadow-xs">
              <BookOpen className="w-4 h-4 text-blue-600" />
              Study Tips ┬À Exam Updates ┬À Career Guidance
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
              Academic <span className="text-blue-600">Insights &amp; Blog</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
              Practical reading on JEE, NEET, board exam strategies, career guidance,
              and effective learning techniques.
            </p>
          </div>
        </section>

        {/* Category filter */}
        <section className="bg-white border-b border-gray-100 sticky top-16 lg:top-20 z-30">
          <div className="container-wide py-3">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.name === 'All' ? '/blog' : `/blog?category=${encodeURIComponent(cat.name)}`}
                  aria-current={activeCategory === cat.name ? 'page' : undefined}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                    activeCategory === cat.name
                      ? 'bg-blue-50 border-blue-400 text-blue-700'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600'
                  }`}
                >
                  {cat.name}
                  <span className="bg-gray-200 text-gray-500 rounded-full px-1.5 py-0.5 text-[10px] font-bold">
                    {cat.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured posts */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            {featuredPosts.length > 0 && (
              <>
                <h2 className="text-lg font-display font-bold text-gray-900 mb-6">
                  Featured Articles
                </h2>

                <div className="grid md:grid-cols-2 gap-6 mb-14">
                  {featuredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-black/5 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Gradient header */}
                  <div className={`h-44 bg-gradient-to-br ${post.color} flex items-center justify-center relative overflow-hidden`}>
                    <span className="text-6xl opacity-80">{post.icon}</span>
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/20 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4 flex items-center gap-1 text-white/70 text-xs">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display font-bold text-gray-900 text-lg mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">{post.date}</span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-blue-600 group-hover:gap-2 transition-all">
                        Read More <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
                  ))}
                </div>
              </>
            )}

            {/* All posts grid */}
            <h2 className="text-lg font-display font-bold text-gray-900 mb-6">
              All Articles
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md hover:border-blue-400 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{post.icon}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${post.categoryColor}`}>
                      {post.category}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-sm mb-2 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="flex items-center gap-1 text-[10px] text-gray-500 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-full">
                        <Tag className="w-2.5 h-2.5" /> {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                    <span>{post.date}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Official exam news links */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title mb-3">Official Exam News Sources</h2>
            <p className="text-gray-500 mb-8 text-sm">
              For the latest exam notifications, always check official sources directly.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'NTA Official Updates', url: 'https://www.nta.ac.in/', desc: 'JEE Main, NEET UG notifications' },
                { label: 'CBSE Notices', url: 'https://www.cbse.gov.in/', desc: 'Board exam dates and circulars' },
                { label: 'JEE Advanced Updates', url: 'https://jeeadv.ac.in/', desc: 'IIT admission notices' },
                { label: 'Cambridge International', url: 'https://www.cambridgeinternational.org/', desc: 'Official organization information' },
              ].map((r) => (
                <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer"
                  className="bg-gray-50 border border-gray-100 rounded-2xl p-4 hover:border-blue-400 hover:shadow-sm transition-all group">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors leading-snug flex-1">
                      {r.label}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-blue-600 shrink-0 mt-0.5 transition-colors" />
                  </div>
                  <p className="text-xs text-gray-500">{r.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Subscribe / register CTA */}
        <section className="section-padding bg-gradient-to-b from-blue-50/50 via-slate-50 to-white border-t border-blue-100">
          <div className="container-wide text-center">
            <h2 className="text-2xl font-display font-black text-slate-900 mb-3">
              Continue Learning with an Account
            </h2>
            <p className="text-slate-600 mb-6 max-w-md mx-auto font-medium">
              Create an account to access your learner dashboard and the available learning tools.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/register" className="btn bg-blue-600 text-white hover:bg-blue-700 font-bold px-8 py-3 shadow-md shadow-blue-500/25">
                Create Free Account
              </Link>
              <Link href="/contact" className="btn bg-white border-2 border-slate-300 text-slate-800 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50/50 shadow-sm px-8 py-3">
                Suggest a Topic
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
