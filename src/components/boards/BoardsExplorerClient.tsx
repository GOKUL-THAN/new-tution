'use client';

import { T } from '@/components/site/SiteText';
import { useState } from 'react';
import Link from 'next/link';
import type { BoardInfo } from '@/data/education/types';
import { ArrowRight, BookOpen, CheckCircle2, Filter, GraduationCap } from 'lucide-react';

interface BoardMeta {
  slug: string;
  modes: ('Offline' | 'Online' | 'Hybrid')[];
  availability: string;
}

const BOARD_META: Record<string, BoardMeta> = {
  cbse: {
    slug: 'cbse',
    modes: ['Offline', 'Online', 'Hybrid'],
    availability: 'Active Batches (Classes 6–12 · Classes 1–5 on Confirmation)',
  },
  ib: {
    slug: 'ib',
    modes: ['Online'],
    availability: 'Bespoke Online 1:1 / Small-Group (Subject Coverage on Confirmation)',
  },
  igcse: {
    slug: 'igcse',
    modes: ['Online', 'Hybrid'],
    availability: 'Bespoke Online / Hybrid (Subject Series on Confirmation)',
  },
};

const BOARD_PROFILES: Record<string, {
  eyebrow: string;
  summary: string;
  strengths: string[];
  accent: string;
}> = {
  cbse: {
    eyebrow: 'NCERT-led national pathway',
    summary: 'A clear, structured route for concept mastery, board preparation, and strong JEE/NEET alignment.',
    strengths: ['NCERT concept clarity', 'Board exam practice', 'JEE/NEET foundation'],
    accent: 'from-blue-600 to-indigo-600',
  },
  ib: {
    eyebrow: 'Inquiry-led international pathway',
    summary: 'A personalised programme for MYP and DP learners, with support for projects, core requirements, and global university preparation.',
    strengths: ['Inquiry-based learning', 'IA, EE & TOK support', 'Global pathways'],
    accent: 'from-violet-600 to-purple-600',
  },
  igcse: {
    eyebrow: 'Cambridge subject pathway',
    summary: 'Flexible subject choices, rigorous concept development, and focused Cambridge past-paper technique from Lower Secondary to A Level.',
    strengths: ['Cambridge exam technique', 'Subject flexibility', 'International progression'],
    accent: 'from-sky-600 to-blue-700',
  },
};

export default function BoardsExplorerClient({ boards }: { boards: BoardInfo[] }) {
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [selectedMode, setSelectedMode] = useState<string>('ALL');

  const filtered = boards.filter((b) => {
    const meta = BOARD_META[b.slug];
    if (selectedClass !== 'ALL') {
      const clsNum = Number(selectedClass);
      if (!b.classes.includes(clsNum)) return false;
    }
    if (selectedMode !== 'ALL' && meta && !meta.modes.includes(selectedMode as 'Offline' | 'Online' | 'Hybrid')) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-600">
          <Filter className="w-4 h-4 text-brand-600" />
          <T>Filter Programmes by Class &amp; Learning Mode</T>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <div>
            <label htmlFor="board-class-filter" className="block text-xs font-semibold text-slate-500 mb-1">
              <T>Class / Grade</T>
            </label>
            <select
              id="board-class-filter"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="input-field py-2 text-sm"
            >
              <option value="ALL">All Classes (6–12 active)</option>
              {[6, 7, 8, 9, 10, 11, 12].map((c) => (
                <option key={c} value={String(c)}>
                  Class {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="board-mode-filter" className="block text-xs font-semibold text-slate-500 mb-1">
              <T>Learning Mode</T>
            </label>
            <select
              id="board-mode-filter"
              value={selectedMode}
              onChange={(e) => setSelectedMode(e.target.value)}
              className="input-field py-2 text-sm"
            >
              <option value="ALL">All Modes</option>
              <option value="Offline">Offline (Perumbakkam)</option>
              <option value="Online">Live Online</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          <T>No board matches this filter combination. Reset filters above or enquire for custom 1:1 support.</T>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {filtered.map((board) => {
            const meta = BOARD_META[board.slug];
            const profile = BOARD_PROFILES[board.slug] ?? BOARD_PROFILES.cbse;
            const classLink =
              selectedClass !== 'ALL' && board.classes.includes(Number(selectedClass))
                ? `/boards/${board.slug}?class=${selectedClass}#classes`
                : `/boards/${board.slug}`;
            return (
              <article key={board.slug} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className={`bg-gradient-to-br ${profile.accent} p-6 text-white`}>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                      <T>Classes 6-12</T>
                    </span>
                  </div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-white/75"><T>{profile.eyebrow}</T></p>
                  <h2 className="text-2xl font-display font-bold"><T>{board.menuName}</T></h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/85"><T>{profile.summary}</T></p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-5 text-sm leading-relaxed text-slate-600"><T>{board.description}</T></p>
                  <div className="mb-5 space-y-2">
                    {profile.strengths.map((strength) => (
                      <p key={strength} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <T>{strength}</T>
                      </p>
                    ))}
                  </div>
                  {meta && (
                    <p className="mb-4 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-700">
                      <T>{meta.availability}</T>
                    </p>
                  )}
                  <p className="mb-5 flex items-center gap-2 text-xs font-medium text-slate-500">
                    <BookOpen className="h-4 w-4 text-brand-600" />
                    <T>Available for Classes</T>{' '}{board.classes[0]}–{board.classes[board.classes.length - 1]}
                  </p>
                  <div className="mt-auto border-t border-slate-100 pt-4">
                    <Link
                      href={classLink}
                      className="inline-flex items-center gap-2 font-semibold text-sm text-brand-700 hover:text-brand-900"
                    >
                      <T>{selectedClass !== 'ALL' ? `Open Class ${selectedClass} Details` : 'Explore Board & Classes'}</T>{' '}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
