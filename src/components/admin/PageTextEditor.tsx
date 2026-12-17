'use client';

import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Loader2, RotateCcw, Search } from 'lucide-react';
import pageText from '@/lib/content/page-text.json';

const GROUPS = pageText as Record<string, string[]>;
const PAGE_SIZE = 30;

export default function PageTextEditor() {
  const [group, setGroup] = useState(Object.keys(GROUPS).find((name) => name === 'Page: Jee') ?? Object.keys(GROUPS)[0]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [saved, setSaved] = useState<Record<string, string> | null>(null);
  const [changes, setChanges] = useState<Record<string, string | null>>({});
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/admin/text')
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setSaved(data.overrides);
      })
      .catch((error) => setStatus({ ok: false, text: error.message || 'Could not load the text.' }));
  }, []);

  const pending = Object.keys(changes).length;
  useEffect(() => {
    if (!pending) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [pending]);

  // Searching looks through every page, otherwise only the chosen one.
  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return GROUPS[group].map((original) => ({ original, where: '' }));
    return Object.entries(GROUPS).flatMap(([name, list]) =>
      list
        .filter((original) => original.toLowerCase().includes(needle) || saved?.[original]?.toLowerCase().includes(needle))
        .map((original) => ({ original, where: name })),
    );
  }, [group, query, saved]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);

  const valueOf = (original: string) => {
    if (original in changes) return changes[original] ?? original;
    return saved?.[original] ?? original;
  };
  const change = (original: string, value: string | null) => {
    setChanges((prev) => ({ ...prev, [original]: value }));
    setStatus(null);
  };

  const save = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch('/api/admin/text', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ changes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSaved(data.overrides);
      setChanges({});
      setStatus({ ok: true, text: 'Saved. The website now shows these changes.' });
    } catch (error) {
      setStatus({ ok: false, text: (error as Error).message || 'Could not save.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-gray-600">Page or section</span>
          <select value={group} onChange={(e) => { setGroup(e.target.value); setQuery(''); setPage(0); }} className="input-field py-2.5 text-sm">
            {Object.entries(GROUPS).map(([name, list]) => <option key={name} value={name}>{name} ({list.length})</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-gray-600">Search all pages</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} placeholder="Type words you see on the website…" className="input-field py-2.5 pl-9 text-sm" />
          </span>
        </label>
      </div>

      <div className="card divide-y divide-slate-100">
        {!saved && !status && <p className="p-5 text-sm text-gray-500">Loading…</p>}
        {saved && rows.length === 0 && <p className="p-5 text-sm text-gray-500">No text matches.</p>}
        {saved && rows.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE).map(({ original, where }) => {
          const value = valueOf(original);
          const edited = value !== original;
          return (
            <div key={`${where}:${original}`} className="p-4">
              <div className="mb-1.5 flex items-start justify-between gap-3 text-xs text-slate-500">
                <span className="min-w-0 break-words">{where && <strong className="mr-1.5 text-slate-700">{where}</strong>}{edited ? `Original: ${original}` : ''}</span>
                {edited && (
                  <button type="button" onClick={() => change(original, null)} className="flex shrink-0 items-center gap-1 font-semibold text-blue-700">
                    <RotateCcw className="h-3 w-3" /> Restore original
                  </button>
                )}
              </div>
              <textarea
                aria-label={original.slice(0, 80)}
                rows={Math.min(5, Math.max(1, Math.ceil(value.length / 90)))}
                value={value}
                onChange={(e) => change(original, e.target.value)}
                className={`input-field py-2 text-sm ${edited ? '!border-blue-400 bg-blue-50/40' : ''}`}
              />
            </div>
          );
        })}
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>{rows.length} items · page {current + 1} of {pages}</span>
          <span className="flex gap-2">
            <button type="button" className="btn-secondary px-3 py-1.5 text-xs" disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</button>
            <button type="button" className="btn-secondary px-3 py-1.5 text-xs" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Next</button>
          </span>
        </div>
      )}

      <div className="card sticky bottom-3 flex flex-wrap items-center gap-3 p-4">
        <button type="button" onClick={save} disabled={saving || !pending} className="btn-primary px-6 py-2.5 text-sm">
          {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save {pending > 0 ? `${pending} change${pending > 1 ? 's' : ''}` : 'changes'}
        </button>
        {status && (
          <p role="status" className={`flex items-center gap-1.5 text-sm ${status.ok ? 'text-emerald-700' : 'text-red-600'}`}>
            {status.ok && <CheckCircle2 className="h-4 w-4" />} {status.text}
          </p>
        )}
      </div>
    </div>
  );
}
