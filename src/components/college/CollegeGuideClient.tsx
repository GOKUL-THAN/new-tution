'use client';

import { T } from '@/components/site/SiteText';
import { useState, useMemo } from 'react';
import { ExternalLink, MapPin, Search, Scale, X } from 'lucide-react';

export interface InstitutionItem {
  id: string;
  name: string;
  slug: string;
  type: string;
  location: string | null;
  state: string | null;
  officialWebsite: string | null;
  prospectusLink: string | null;
  description: string | null;
  entranceExams: string[];
  coursesOffered: string[];
  academicYear: string | null;
  lastVerified: string | null;
}

export default function CollegeGuideClient({ institutions }: { institutions: InstitutionItem[] }) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return institutions.filter((inst) => {
      if (typeFilter !== 'ALL' && inst.type !== typeFilter) return false;
      if (q) {
        const hay = `${inst.name} ${inst.location || ''} ${inst.state || ''} ${inst.entranceExams.join(' ')} ${inst.coursesOffered.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [institutions, search, typeFilter]);

  const compareList = institutions.filter((i) => compareIds.includes(i.id));

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search colleges by name, city, state, or entrance exam..."
            className="input-field pl-10 py-2.5 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['ALL', 'ENGINEERING', 'MEDICAL', 'UNIVERSITY', 'COLLEGE'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                typeFilter === t
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
              }`}
            >
              <T>{t === 'ALL' ? 'All Institutions' : t}</T>
            </button>
          ))}
        </div>
      </div>

      {compareList.length > 0 && (
        <div className="card p-6 border-2 border-brand-200 bg-brand-50/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-brand-600" />
              <T>Side-by-Side Comparison (</T>{compareList.length}<T>/3)</T>
            </h3>
            <button type="button" onClick={() => setCompareIds([])} className="text-xs font-semibold text-slate-500 hover:text-slate-800">
              <T>Clear Comparison</T>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm bg-white rounded-xl overflow-hidden border border-slate-200">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left p-3 text-xs font-semibold text-slate-500"><T>Attribute</T></th>
                  {compareList.map((inst) => (
                    <th key={inst.id} className="text-left p-3 font-bold text-slate-900">
                      <div className="flex items-center justify-between gap-2">
                        <span><T>{inst.name}</T></span>
                        <button type="button" onClick={() => toggleCompare(inst.id)} aria-label={`Remove ${inst.name}`}>
                          <X className="w-4 h-4 text-slate-400 hover:text-red-500" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                <tr>
                  <td className="p-3 font-semibold text-slate-600"><T>Type</T></td>
                  {compareList.map((i) => <td key={i.id} className="p-3"><T>{i.type}</T></td>)}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-600"><T>Location</T></td>
                  {compareList.map((i) => <td key={i.id} className="p-3"><T>{i.location || '—'}</T></td>)}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-600"><T>Entrance Exams</T></td>
                  {compareList.map((i) => <td key={i.id} className="p-3"><T>{i.entranceExams.join(', ') || '—'}</T></td>)}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-600"><T>Programmes</T></td>
                  {compareList.map((i) => <td key={i.id} className="p-3"><T>{i.coursesOffered.join(', ') || '—'}</T></td>)}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-600"><T>Official Portal</T></td>
                  {compareList.map((i) => (
                    <td key={i.id} className="p-3">
                      {i.officialWebsite ? (
                        <a href={i.officialWebsite} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold hover:underline">
                          <T>Visit Official Site</T>
                        </a>
                      ) : '—'}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="card p-10 text-center text-slate-500">
          <T>No institutions matched your filter. Try clearing the search query.</T>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((col) => {
            const isCompared = compareIds.includes(col.id);
            return (
              <div key={col.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <div className={`${col.type === 'MEDICAL' ? 'bg-emerald-700' : col.type === 'UNIVERSITY' ? 'bg-violet-700' : 'bg-blue-700'} px-5 py-4`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-white text-base"><T>{col.name}</T></h3>
                        {col.location && (
                          <div className="flex items-center gap-1 text-white/80 text-xs mt-1">
                            <MapPin className="w-3 h-3" />
                            <T>{col.location}</T>
                          </div>
                        )}
                      </div>
                      <span className="bg-white/20 text-white text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0">
                        <T>{col.type}</T>
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    {col.description && (
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed"><T>{col.description}</T></p>
                    )}

                    {col.entranceExams.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 mb-3">
                        <span className="text-xs text-gray-500"><T>Entrance:</T></span>
                        {col.entranceExams.map((ex) => (
                          <span key={ex} className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                            <T>{ex}</T>
                          </span>
                        ))}
                      </div>
                    )}

                    {col.coursesOffered.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {col.coursesOffered.map((c) => (
                          <span key={c} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                            <T>{c}</T>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {col.officialWebsite && (
                      <a href={col.officialWebsite} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-blue-600 font-semibold hover:underline">
                        <T>Official Site</T>{' '}<ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {col.prospectusLink && (
                      <a href={col.prospectusLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 hover:underline">
                        <T>Counselling</T>{' '}<ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCompare(col.id)}
                    className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition ${
                      isCompared
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-brand-400'
                    }`}
                  >
                    <T>{isCompared ? 'Selected' : '+ Compare'}</T>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
