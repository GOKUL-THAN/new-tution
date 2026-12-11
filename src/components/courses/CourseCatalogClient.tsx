'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { BookOpen, Clock, Search, Filter, ArrowUpDown, GraduationCap } from 'lucide-react';

export interface CatalogCourse {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  level: string;
  examCategory: string | null;
  duration: string | null;
  isFree: boolean;
  price: number;
  isFeatured: boolean;
  subject: { name: string; slug: string } | null;
  lessonCount: number;
}

const courseGradients = [
  'from-blue-500 to-indigo-600',
  'from-violet-500 to-purple-600',
  'from-emerald-500 to-cyan-600',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-pink-600',
];

const PAGE_SIZE = 9;

export default function CourseCatalogClient({
  courses,
  initialSubject = 'all',
}: {
  courses: CatalogCourse[];
  initialSubject?: string;
}) {
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState(initialSubject);
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [pricingFilter, setPricingFilter] = useState<'ALL' | 'FREE' | 'PAID'>('ALL');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'title'>('featured');
  const [page, setPage] = useState(1);

  const subjectOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of courses) {
      if (c.subject) map.set(c.subject.slug, c.subject.name);
    }
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [courses]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = courses.filter((c) => {
      if (subjectFilter !== 'all' && c.subject?.slug !== subjectFilter) return false;
      if (levelFilter !== 'ALL' && c.level !== levelFilter) return false;
      const free = c.isFree || c.price === 0;
      if (pricingFilter === 'FREE' && !free) return false;
      if (pricingFilter === 'PAID' && free) return false;
      if (q) {
        const hay = `${c.title} ${c.shortDescription || ''} ${c.description} ${c.subject?.name || ''} ${c.examCategory || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return b.lessonCount - a.lessonCount;
    });
  }, [courses, search, subjectFilter, levelFilter, pricingFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <>
      <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-16 relative overflow-hidden border-b border-slate-200/80">
        <div className="container-wide text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-4 shadow-xs">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            Course Catalogue · {courses.length} Published Courses
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
            Course <span className="text-blue-600">Catalogue</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-xl mx-auto mb-8 leading-relaxed">
            Browse structured courses for school boards, JEE, NEET, and competitive examinations.
          </p>
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              aria-label="Search courses"
              placeholder="Search courses by title, subject, or exam..."
              className="w-full px-12 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-600 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
            />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase">
                <Filter className="w-3.5 h-3.5" /> Filter:
              </span>
              <select
                value={subjectFilter}
                onChange={(e) => {
                  setSubjectFilter(e.target.value);
                  setPage(1);
                }}
                aria-label="Filter by subject"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 bg-white"
              >
                <option value="all">All Subjects</option>
                {subjectOptions.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>

              <select
                value={levelFilter}
                onChange={(e) => {
                  setLevelFilter(e.target.value);
                  setPage(1);
                }}
                aria-label="Filter by level"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 bg-white"
              >
                <option value="ALL">All Levels</option>
                <option value="BEGINNER">Beginner</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
                <option value="ALL_LEVELS">Comprehensive (All Levels)</option>
              </select>

              <select
                value={pricingFilter}
                onChange={(e) => {
                  setPricingFilter(e.target.value as 'ALL' | 'FREE' | 'PAID');
                  setPage(1);
                }}
                aria-label="Filter by fee"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 bg-white"
              >
                <option value="ALL">All Pricing</option>
                <option value="FREE">Free Courses</option>
                <option value="PAID">Paid Programmes</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-slate-600" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                aria-label="Sort courses"
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 bg-white"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Fee: Low to High</option>
                <option value="price-desc">Fee: High to Low</option>
                <option value="title">Alphabetical</option>
              </select>
            </div>
          </div>

          {paginated.length === 0 ? (
            <div className="card p-10 text-center text-gray-600">
              <p className="font-semibold text-gray-900">No courses match your selected filters.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSubjectFilter('all');
                  setLevelFilter('ALL');
                  setPricingFilter('ALL');
                  setPage(1);
                }}
                className="btn-secondary mt-4"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map((course, index) => {
                const isFree = course.isFree || course.price === 0;
                return (
                  <Link
                    key={course.slug}
                    href={`/courses/${course.slug}`}
                    className="card-hover group overflow-hidden flex flex-col"
                  >
                    <div
                      className={`h-36 bg-gradient-to-br ${
                        courseGradients[index % courseGradients.length]
                      } relative p-5 flex flex-col justify-between`}
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        {course.subject && (
                          <span className="text-xs px-3 py-1 rounded-full bg-white/20 text-white font-medium">
                            {course.subject.name}
                          </span>
                        )}
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-semibold ${
                            isFree ? 'bg-emerald-700 text-white' : 'bg-white text-slate-900'
                          }`}
                        >
                          {isFree ? 'Free' : `₹${(course.price / 100).toLocaleString('en-IN')}`}
                        </span>
                      </div>
                      <p className="text-white/80 text-xs font-medium uppercase tracking-wider">
                        {course.level.replace(/_/g, ' ')}
                      </p>
                      <div className="absolute top-3 right-3 w-16 h-16 rounded-full bg-white/10" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                          {course.shortDescription || course.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4 text-brand-600" />
                          {course.lessonCount > 0
                            ? `${course.lessonCount} lessons`
                            : 'Curriculum launching soon'}
                        </span>
                        {course.duration && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {course.duration}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="btn-secondary px-4 py-2 text-xs disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-sm text-slate-600 font-medium">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="btn-secondary px-4 py-2 text-xs disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
