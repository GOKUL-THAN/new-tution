'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import type { SearchResultItem } from '@/app/api/search/route';

const CATEGORIES: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'courses', label: 'Courses' },
  { key: 'subjects', label: 'Subjects' },
  { key: 'languages', label: 'Languages' },
  { key: 'boards', label: 'Boards' },
  { key: 'classes', label: 'Classes' },
  { key: 'exams', label: 'Exams' },
  { key: 'activities', label: 'Activities' },
  { key: 'colleges', label: 'Colleges' },
  { key: 'faqs', label: 'FAQs' },
];

export default function GlobalSearchClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQ = searchParams.get('q') || '';
  const initialCat = searchParams.get('category') || 'all';

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState(initialCat);
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const runSearch = async (q: string, cat: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&category=${encodeURIComponent(cat)}`);
      if (!res.ok) throw new Error('Search request failed');
      const data = await res.json();
      setResults(data.results || []);
    } catch {
      setError('Unable to load search results. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setQuery(initialQ);
    setCategory(initialCat);
    runSearch(initialQ, initialCat);
  }, [initialQ, initialCat]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'all') params.set('category', category);
    router.push(`/search${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const selectCategory = (cat: string) => {
    setCategory(cat);
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (cat !== 'all') params.set('category', cat);
    router.push(`/search${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="container-wide py-10 space-y-6">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses, boards (CBSE, Samacheer), languages (JLPT, DELF), JEE, NEET, colleges..."
            aria-label="Website search"
            className="input-field pl-11 py-3 text-sm w-full"
          />
        </div>
        <button type="submit" className="btn-primary px-7 py-3 text-sm shrink-0">
          Search
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => selectCategory(c.key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              category === c.key
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="card p-12 text-center">
          <Loader2 className="w-6 h-6 animate-spin text-brand-600 mx-auto" />
          <p className="text-sm text-slate-500 mt-3">Searching Global Minds Academy...</p>
        </div>
      ) : error ? (
        <div className="card p-6 border-red-200 bg-red-50 flex items-center gap-3 text-red-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      ) : results.length === 0 ? (
        <div className="card p-10 text-center space-y-3">
          <p className="font-display font-bold text-slate-900">No matches found for &ldquo;{query}&rdquo;</p>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Try shorter keywords such as <span className="font-semibold">CBSE</span>, <span className="font-semibold">NEET</span>, <span className="font-semibold">Japanese</span>, <span className="font-semibold">Physics</span>, or <span className="font-semibold">Robotics</span>.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-2">
            {['NEET', 'JEE Main', 'CBSE', 'Japanese', 'Physics'].map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setQuery(suggestion);
                  router.push(`/search?q=${encodeURIComponent(suggestion)}`);
                }}
                className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-700"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Showing {results.length} result{results.length === 1 ? '' : 's'}
            {query ? ` for "${query}"` : ''}
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {results.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="card p-5 hover:border-brand-300 hover:shadow-md transition-all group flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[11px] font-bold">
                      {item.badge}
                    </span>
                    <span className="text-[11px] text-slate-600 truncate max-w-[200px]">{item.subtitle}</span>
                  </div>
                  <h2 className="font-display font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{item.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
                  Open page <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
