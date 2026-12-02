'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { BoardInfo } from '@/data/education/types';
import { ArrowRight, Filter } from 'lucide-react';

interface BoardMeta {
  slug: string;
  mediums: ('English' | 'Tamil')[];
  modes: ('Offline' | 'Online' | 'Hybrid')[];
  availability: string;
}

const BOARD_META: Record<string, BoardMeta> = {
  cbse: {
    slug: 'cbse',
    mediums: ['English', 'Tamil'],
    modes: ['Offline', 'Online', 'Hybrid'],
    availability: 'Active Batches (Classes 6–12 · Classes 1–5 on Confirmation)',
  },
  icse: {
    slug: 'icse',
    mediums: ['English'],
    modes: ['Offline', 'Online', 'Hybrid'],
    availability: 'Active Batches (ICSE 6–10 · ISC 11–12 Streams)',
  },
  'tn-state-board': {
    slug: 'tn-state-board',
    mediums: ['English', 'Tamil'],
    modes: ['Offline', 'Online', 'Hybrid'],
    availability: 'Active Batches (Samacheer Classes 6–12 · Tamil & English Medium)',
  },
  'tn-matriculation': {
    slug: 'tn-matriculation',
    mediums: ['English', 'Tamil'],
    modes: ['Offline', 'Online', 'Hybrid'],
    availability: 'Active Batches (Classes 6–10)',
  },
  ib: {
    slug: 'ib',
    mediums: ['English'],
    modes: ['Online'],
    availability: 'Bespoke Online 1:1 / Small-Group (Subject Coverage on Confirmation)',
  },
  igcse: {
    slug: 'igcse',
    mediums: ['English'],
    modes: ['Online', 'Hybrid'],
    availability: 'Bespoke Online / Hybrid (Subject Series on Confirmation)',
  },
};

export default function BoardsExplorerClient({ boards }: { boards: BoardInfo[] }) {
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [selectedMedium, setSelectedMedium] = useState<string>('ALL');
  const [selectedMode, setSelectedMode] = useState<string>('ALL');

  const filtered = boards.filter((b) => {
    const meta = BOARD_META[b.slug];
    if (selectedClass !== 'ALL') {
      const clsNum = Number(selectedClass);
      if (!b.classes.includes(clsNum)) return false;
    }
    if (selectedMedium !== 'ALL' && meta && !meta.mediums.includes(selectedMedium as 'English' | 'Tamil')) {
      return false;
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
          Filter Programmes by Class, Medium &amp; Learning Mode
        </div>
        <div className="grid sm:grid-cols-3 gap-3 text-sm">
          <div>
            <label htmlFor="board-class-filter" className="block text-xs font-semibold text-slate-500 mb-1">
              Class / Grade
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
            <label htmlFor="board-medium-filter" className="block text-xs font-semibold text-slate-500 mb-1">
              Instruction Medium
            </label>
            <select
              id="board-medium-filter"
              value={selectedMedium}
              onChange={(e) => setSelectedMedium(e.target.value)}
              className="input-field py-2 text-sm"
            >
              <option value="ALL">All Mediums</option>
              <option value="English">English Medium</option>
              <option value="Tamil">Tamil Medium / Bilingual</option>
            </select>
          </div>
          <div>
            <label htmlFor="board-mode-filter" className="block text-xs font-semibold text-slate-500 mb-1">
              Learning Mode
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
          No board matches this filter combination. Reset filters above or enquire for custom 1:1 support.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((board) => {
            const meta = BOARD_META[board.slug];
            const classLink =
              selectedClass !== 'ALL' && board.classes.includes(Number(selectedClass))
                ? `/boards/${board.slug}/class-${selectedClass}`
                : `/boards/${board.slug}`;
            return (
              <article key={board.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-brand-700">{board.curriculum}</p>
                  <h2 className="mb-2 text-xl font-bold text-slate-900">{board.menuName}</h2>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600">{board.description}</p>
                  {meta && (
                    <p className="mb-3 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-100">
                      {meta.availability}
                    </p>
                  )}
                  <p className="mb-5 text-xs font-medium text-slate-500">
                    Classes {board.classes[0]}–{board.classes[board.classes.length - 1]}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <Link
                    href={classLink}
                    className="inline-flex items-center gap-2 font-semibold text-sm text-brand-700 hover:text-brand-900"
                  >
                    {selectedClass !== 'ALL' ? `Open Class ${selectedClass}` : 'View Board Details'}{' '}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {board.slug === 'icse' && (
                    <Link href="/boards/isc" className="text-xs font-semibold text-slate-500 hover:text-brand-700">
                      ISC 11–12 →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
