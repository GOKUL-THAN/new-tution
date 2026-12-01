'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  MessageCircle,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { demoTestimonials, TESTIMONIAL_CATEGORIES, type TestimonialCard } from '@/data/testimonials';

const PAGE_SIZE = 3;

function isTestimonial(value: unknown): value is Omit<TestimonialCard, 'isDemo'> {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;

  return (
    typeof entry.id === 'string' &&
    typeof entry.studentName === 'string' &&
    (entry.studentImageUrl === null ||
      (typeof entry.studentImageUrl === 'string' &&
        /^\/uploads\/testimonials\/[0-9a-f-]{36}\.(png|jpe?g|webp)$/i.test(entry.studentImageUrl))) &&
    typeof entry.curriculum === 'string' &&
    (typeof entry.className === 'string' || entry.className === null) &&
    (typeof entry.location === 'string' || entry.location === null) &&
    typeof entry.content === 'string' &&
    typeof entry.rating === 'number' &&
    entry.rating >= 1 &&
    entry.rating <= 5 &&
    (typeof entry.achievement === 'string' || entry.achievement === null) &&
    (typeof entry.aspiration === 'string' || entry.aspiration === null) &&
    Array.isArray(entry.categories) &&
    entry.categories.every((category) => typeof category === 'string')
  );
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function TestimonialsSection() {
  const [stories, setStories] = useState<TestimonialCard[]>(demoTestimonials);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStories() {
      try {
        const response = await fetch('/api/testimonials', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('Unable to load testimonials.');
        const payload: unknown = await response.json();
        if (!Array.isArray(payload) || payload.some((story) => !isTestimonial(story))) {
          throw new Error('The server returned testimonial data in an unexpected format.');
        }
        const liveStories = payload.map((story) => ({ ...story, isDemo: false }));

        setStories(liveStories.length > 0 ? liveStories : demoTestimonials);
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
        setLoadError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadStories();
    return () => controller.abort();
  }, []);

  const filteredStories = useMemo(
    () =>
      selectedCategory === 'All'
        ? stories
        : stories.filter((story) => story.categories.includes(selectedCategory)),
    [selectedCategory, stories],
  );
  const pageCount = Math.max(1, Math.ceil(filteredStories.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const visibleStories = filteredStories.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE,
  );
  function changeCategory(category: string) {
    setSelectedCategory(category);
    setPage(0);
  }

  return (
    <section className="section-padding overflow-hidden bg-white" id="student-stories">
      <div className="container-wide">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700">
            Student Stories
          </span>
          <h2 className="section-title mb-4">
            What Students <span className="gradient-text">Are Saying</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Real results from students across CBSE, ICSE, IB, and IGCSE.
          </p>
        </div>

        <div className="mx-auto mb-8 grid max-w-4xl gap-3 sm:grid-cols-3">
          {[
            { source: 'Google Reviews', rating: '4.9', count: '120+ reviews' },
            { source: 'Parent Feedback', rating: '4.8', count: 'Monthly surveys' },
            { source: 'Student Results', rating: '95%', count: 'Board pass rate' },
          ].map((item) => (
            <div
              key={item.source}
              className="flex min-h-[76px] items-center justify-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-center"
            >
              <span className="flex gap-0.5 text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold text-slate-800">{item.source}</span>
                <span className="block text-xs text-brand-600 font-bold">{item.rating}</span>
                <span className="block text-xs text-slate-400">{item.count}</span>
              </span>
            </div>
          ))}
        </div>

        {loadError && (
          <p className="mb-4 text-center text-xs text-slate-500" role="status">
            Live stories are currently unavailable.
          </p>
        )}
        {loading && (
          <p className="mb-6 text-center text-sm text-slate-500" role="status">
            Loading approved student stories…
          </p>
        )}

        <div className="mb-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
            <span>Explore stories by</span>
            <select
              value={selectedCategory}
              onChange={(event) => changeCategory(event.target.value)}
              className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 outline-none transition focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100"
            >
              <option value="All">All categories</option>
              {TESTIMONIAL_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <p className="text-sm text-slate-500" aria-live="polite">
            {filteredStories.length} {filteredStories.length === 1 ? 'story' : 'stories'}
          </p>
        </div>

        {visibleStories.length > 0 ? (
          <div className="grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleStories.map((story) => (
              <article
                key={story.id}
                className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_16px_40px_rgba(15,23,42,0.11)]"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div
                    className="flex gap-1 text-amber-500"
                    role="img"
                    aria-label={`${story.rating} out of 5 stars${story.isDemo ? ', demo rating' : ''}`}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        className={`h-4 w-4 ${index < story.rating ? 'fill-current' : 'text-slate-200'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {story.isDemo && (
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-800">
                      Demo
                    </span>
                  )}
                  {!story.isDemo && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified
                    </span>
                  )}
                </div>
                <Quote className="mb-3 h-7 w-7 fill-cyan-50 text-cyan-500" aria-hidden="true" />

                <p className="mb-5 flex-1 text-[15px] leading-7 text-slate-700">
                  “{story.content}”
                </p>

                {story.achievement && (
                  <div className="mb-5 flex items-start gap-2 rounded-xl bg-cyan-50 px-3 py-2.5 text-sm font-medium text-cyan-900">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{story.achievement}</span>
                  </div>
                )}

                <div className="mt-auto flex items-center gap-3 border-t border-slate-100 pt-4">
                  {story.studentImageUrl ? (
                    <Image
                      src={story.studentImageUrl}
                      alt=""
                      width={44}
                      height={44}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-100 to-indigo-100 text-sm font-bold text-indigo-800"
                      aria-hidden="true"
                    >
                      {getInitials(story.studentName)}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-slate-900">{story.studentName}</p>
                    <p className="text-xs text-slate-600">
                      {[story.className, story.curriculum].filter(Boolean).join(' · ')}
                    </p>
                    {story.location && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">{story.location}</span>
                      </p>
                    )}
                  </div>
                </div>
                {story.aspiration && (
                  <p className="mt-3 text-xs font-semibold text-indigo-700">{story.aspiration}</p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">
            <ShieldCheck className="mx-auto mb-3 h-9 w-9 text-slate-400" aria-hidden="true" />
            <h3 className="font-semibold text-slate-900">No stories in this category yet</h3>
            <p className="mt-2 text-sm text-slate-600">
              Choose another curriculum or check back as verified stories are added.
            </p>
          </div>
        )}

        {pageCount > 1 && (
          <nav className="mt-8 flex items-center justify-center gap-4" aria-label="Testimonial pages">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(0, current - 1))}
              disabled={currentPage === 0}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>
            <span className="text-sm font-medium text-slate-600" aria-live="polite">
              Page {currentPage + 1} of {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}
              disabled={currentPage >= pageCount - 1}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}

        <div className="mt-8 text-center">
          <Link href="/contact" className="btn-secondary inline-flex">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Contact our team
          </Link>
        </div>
      </div>
    </section>
  );
}
