'use client';

import { T } from '@/components/site/SiteText';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CLASS_INFO, EDUCATION_BOARDS } from '@/data/education';
import { ArrowRight, BookOpen, GraduationCap } from 'lucide-react';

interface ClassesExplorerClientProps {
  initialSelectedClass?: number;
}

export default function ClassesExplorerClient({
  initialSelectedClass,
}: ClassesExplorerClientProps) {
  const [selectedClass, setSelectedClassState] = useState<number | null>(
    initialSelectedClass ?? null,
  );
  useEffect(() => {
    const queryClass = Number(
      new URLSearchParams(window.location.search).get('class'),
    );
    if (CLASS_INFO.some((classItem) => classItem.number === queryClass)) {
      setSelectedClassState(queryClass);
    }
  }, []);

  const selectClass = (classNumber: number | null) => {
    const url = new URL(window.location.href);
    if (classNumber === null) {
      url.searchParams.delete('class');
      url.hash = '';
    } else {
      url.searchParams.set('class', String(classNumber));
      url.hash = `class-details-${classNumber}`;
    }
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    setSelectedClassState(classNumber);
  };

  const selectedClassInfo = CLASS_INFO.find(
    (classItem) => classItem.number === selectedClass,
  );
  const availableBoards = selectedClassInfo
    ? EDUCATION_BOARDS.filter((board) =>
        board.classes.includes(selectedClassInfo.number),
      )
    : [];
  const detailsId = selectedClassInfo
    ? `class-details-${selectedClassInfo.number}`
    : undefined;

  return (
    <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
      <div className="container-wide max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
              <GraduationCap aria-hidden="true" className="h-4 w-4" />
              <T>Classes 6–12</T>
            </p>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              <T>Choose a class</T>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              <T>Compare the learning stages, then explore the curriculum
              information available for each board.</T>
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-600 shadow-sm">
            <BookOpen aria-hidden="true" className="h-4 w-4 text-brand-700" />
            <T>7 classes</T>
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CLASS_INFO.map((classItem) => {
            const isSelected = selectedClass === classItem.number;
            return (
              <button
                key={classItem.number}
                type="button"
                onClick={() =>
                  selectClass(isSelected ? null : classItem.number)
                }
                aria-pressed={isSelected}
                aria-expanded={isSelected}
                aria-controls={isSelected ? detailsId : undefined}
                className={`group min-h-40 rounded-2xl border p-5 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                  isSelected
                    ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-100'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-700">
                    <T>{classItem.stage}</T>
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-black transition ${
                      isSelected
                        ? 'bg-brand-700 text-white'
                        : 'bg-slate-100 text-slate-800 group-hover:bg-brand-100 group-hover:text-brand-800'
                    }`}
                  >
                    {classItem.number}
                  </span>
                </span>
                <span className="mt-4 block text-base font-bold text-slate-900">
                  <T>Class</T>{' '}{classItem.number}
                </span>
                <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-slate-600">
                  <T>{classItem.description}</T>
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                  <T>{isSelected ? 'Hide details' : 'Explore class'}</T>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {selectedClassInfo && detailsId && (
          <div
            id={detailsId}
            role="region"
            aria-labelledby={`${detailsId}-title`}
            className="scroll-mt-24 mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-7"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
                  <T>{selectedClassInfo.stage}</T>{' '}<T>· Class</T>{' '}{selectedClassInfo.number}
                </p>
                <h2
                  id={`${detailsId}-title`}
                  className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl"
                >
                  <T>Class</T>{' '}{selectedClassInfo.number}{' '}<T>learning overview</T>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => selectClass(null)}
                className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                <T>Close details</T>
              </button>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-5">
                <h3 className="mb-2 font-bold text-slate-900">
                  <T>Learning stage</T>
                </h3>
                <p className="text-sm leading-7 text-slate-600">
                  <T>{selectedClassInfo.description}</T>
                </p>
                <h3 className="mb-3 mt-6 font-bold text-slate-900">
                  <T>Common subject areas</T>
                </h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {selectedClassInfo.subjects.map((subject) => (
                    <li
                      key={subject}
                      className="rounded-xl border border-slate-100 bg-white px-3 py-2.5 text-sm text-slate-700"
                    >
                      <T>{subject}</T>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-3 font-bold text-slate-900">
                  <T>Explore Class</T>{' '}{selectedClassInfo.number}{' '}<T>by board</T>
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {availableBoards.map((board) => (
                    <Link
                      key={board.slug}
                      href={`/boards/${board.slug}?class=${selectedClassInfo.number}#classes`}
                      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                    >
                      <span className="text-xs font-semibold text-brand-700">
                        <T>{board.curriculum}</T>
                      </span>
                      <span className="mt-1 flex items-center justify-between gap-2 font-bold text-slate-900 group-hover:text-brand-800">
                        <T>{board.menuName}</T>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                        />
                      </span>
                      <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        <T>{board.classDescriptions?.[selectedClassInfo.number] ??
                          board.description}</T>
                      </span>
                    </Link>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  <T>Subject choices, programme placement, and assessments can
                  vary by board and school. Confirm the current requirements
                  with the student&apos;s school.</T>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
