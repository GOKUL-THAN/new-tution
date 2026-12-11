'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { BoardInfo } from '@/data/education';
import { getCurriculumLevel } from '@/data/education';
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

interface BoardClassesClientProps {
  board: BoardInfo;
  initialSelectedClass?: number;
}

export default function BoardClassesClient({
  board,
  initialSelectedClass,
}: BoardClassesClientProps) {
  const [selectedClass, setSelectedClassState] = useState<number | null>(
    initialSelectedClass ?? null,
  );

  useEffect(() => {
    const queryClass = Number(
      new URLSearchParams(window.location.search).get('class'),
    );
    if (board.classes.includes(queryClass)) setSelectedClassState(queryClass);
  }, [board.classes]);

  const selectClass = (classNumber: number | null) => {
    const url = new URL(window.location.href);
    if (classNumber === null) {
      url.searchParams.delete('class');
      url.hash = 'classes';
    } else {
      url.searchParams.set('class', String(classNumber));
      url.hash = 'classes';
    }
    window.history.replaceState(
      null,
      '',
      `${url.pathname}${url.search}${url.hash}`,
    );
    setSelectedClassState(classNumber);
  };

  const stage = selectedClass
    ? board.stages[getCurriculumLevel(selectedClass)]
    : undefined;
  const classDescription = selectedClass
    ? board.classDescriptions?.[selectedClass]
    : undefined;
  const previousClass = selectedClass
    ? board.classes.find((classNumber) => classNumber === selectedClass - 1)
    : undefined;
  const nextClass = selectedClass
    ? board.classes.find((classNumber) => classNumber === selectedClass + 1)
    : undefined;
  const detailsId = selectedClass
    ? `class-details-${board.slug}-${selectedClass}`
    : undefined;

  const renderClassButton = (classNumber: number, compact = false) => {
    const isSelected = selectedClass === classNumber;
    const classDetailsId = `class-details-${board.slug}-${classNumber}`;

    return (
      <button
        key={classNumber}
        type="button"
        onClick={() => selectClass(isSelected ? null : classNumber)}
        aria-pressed={isSelected}
        aria-expanded={isSelected}
        aria-controls={isSelected ? classDetailsId : undefined}
        className={`group w-full rounded-2xl border text-left transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
          compact
            ? 'min-h-16 border-slate-200 bg-white px-4 py-3 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md'
            : 'min-h-36 border-slate-200 bg-white p-4 shadow-sm hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg sm:min-h-40 sm:p-5'
        } ${
          isSelected
            ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-100'
            : ''
        }`}
      >
        {compact ? (
          <span className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-lg font-black text-slate-800 group-hover:bg-brand-50 group-hover:text-brand-700">
                {classNumber}
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Class {classNumber}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-slate-700">
                  {classNumber <= 8
                    ? 'Middle school'
                    : classNumber <= 10
                      ? 'Secondary'
                      : 'Senior secondary'}
                </span>
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-brand-700 transition-transform group-hover:translate-x-1"
            />
          </span>
        ) : (
          <>
            <span className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-600">
                Class
              </span>
              <GraduationCap
                aria-hidden="true"
                className="h-5 w-5 text-brand-600"
              />
            </span>
            <span className="mt-3 block text-4xl font-black tracking-tight text-slate-900 group-hover:text-brand-700">
              {classNumber}
            </span>
            <span className="mt-1 block text-xs font-medium text-slate-500">
              {classNumber <= 8
                ? 'Middle school'
                : classNumber <= 10
                  ? 'Secondary'
                  : 'Senior secondary'}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
              Explore class
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
              />
            </span>
          </>
        )}
      </button>
    );
  };

  return (
    <section className="section-padding bg-gradient-to-b from-slate-50 to-white" id="classes">
      <div className="container-wide max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-700 shadow-sm">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              {board.curriculum} · Classes 6–12
            </span>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Find your class pathway
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Choose a class to explore its learning focus, subjects, and
              {` ${board.menuName}`} guidance.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-600 shadow-sm">
            <GraduationCap
              aria-hidden="true"
              className="h-4 w-4 text-brand-700"
            />
            {board.classes.length} classes available
          </div>
        </div>

        {selectedClass && classDescription && stage && detailsId ? (
          <div className="flex flex-col">
            <div
              id={detailsId}
              role="region"
              aria-labelledby={`${detailsId}-title`}
              className="order-2 mt-7 scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-7"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-700 text-2xl font-black text-white shadow-md shadow-brand-900/15">
                    {selectedClass}
                  </span>
                  <div className="min-w-0">
                    <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
                      {board.menuName} · {stage.label}
                    </p>
                    <h3
                      id={`${detailsId}-title`}
                      className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl"
                    >
                      Class {selectedClass} learning pathway
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {board.curriculum}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => selectClass(null)}
                  aria-label={`Hide Class ${selectedClass} details`}
                  className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  Close details
                </button>
              </div>

              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,0.9fr)]">
                <article className="rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50/70 to-white p-5 sm:p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-700 shadow-sm ring-1 ring-brand-100">
                      <Sparkles aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900">
                        Learning focus
                      </h4>
                      <p className="text-xs text-slate-500">
                        A guide to {board.menuName} · Class {selectedClass}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-7 text-slate-700">
                    {classDescription}
                  </p>
                  <div className="mt-5 border-t border-brand-100 pt-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-800">
                      {stage.label}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {stage.description}
                    </p>
                  </div>
                </article>

                <div className="space-y-5">
                  <article className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
                    <h4 className="mb-4 flex items-center gap-2 font-bold text-slate-900">
                      <BookOpen
                        aria-hidden="true"
                        className="h-4 w-4 text-brand-700"
                      />
                      Subject areas
                    </h4>
                    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                      {stage.subjects.map((subject) => (
                        <li
                          key={subject}
                          className="rounded-xl border border-slate-100 bg-white px-3 py-2.5 text-sm text-slate-700 shadow-sm shadow-slate-900/[0.02]"
                        >
                          {subject}
                        </li>
                      ))}
                    </ul>
                    {stage.streams?.map((stream) => (
                      <div
                        key={stream.name}
                        className="mt-4 border-t border-slate-200 pt-4"
                      >
                        <h5 className="mb-2 text-sm font-bold text-slate-900">
                          {stream.name}
                        </h5>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {stream.subjects.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </article>

                  <aside className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                    <h4 className="mb-2 font-bold text-slate-900">
                      About this pathway
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-700">
                      {board.description}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {board.classNote}
                    </p>
                    <Link
                      href={`/contact?class=${selectedClass}&board=${board.slug}`}
                      className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white shadow-md shadow-brand-900/10 transition hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                    >
                      Ask about Class {selectedClass} tuition
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </aside>
                </div>
              </div>

              <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
                Subject choices and assessment details can vary by school.
                Confirm the current syllabus with the student&apos;s school.
              </p>

              {(previousClass || nextClass) && (
                <div className="mt-5 flex flex-wrap justify-between gap-3">
                  {previousClass ? (
                    <button
                      type="button"
                      onClick={() => selectClass(previousClass)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                    >
                      <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                      Class {previousClass}
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextClass ? (
                    <button
                      type="button"
                      onClick={() => selectClass(nextClass)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-right text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                    >
                      Class {nextClass}
                      <ChevronRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                  ) : (
                    <span />
                  )}
                </div>
              )}
            </div>

            {board.classes.length > 1 && (
              <div className="order-1 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="mb-4">
                  <h3 className="font-bold text-slate-900">Choose a class</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Switch to see the pathway for another class.
                  </p>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                  {board.classes.map((classNumber) =>
                    renderClassButton(classNumber, true),
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {board.classes.map((classNumber) =>
              renderClassButton(classNumber),
            )}
          </div>
        )}

        <p className="mt-5 text-xs leading-relaxed text-slate-500">
          Subject offerings and assessment details can vary by school. Confirm
          the current syllabus with the student&apos;s school.
        </p>
      </div>
    </section>
  );
}
