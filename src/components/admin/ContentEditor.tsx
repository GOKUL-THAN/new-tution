'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Loader2, Plus, Trash2 } from 'lucide-react';
import { CONTENT_SECTIONS, type ContentItem, type ContentSection } from '@/lib/content/schema';

export default function ContentEditor({ group }: { group: ContentSection['group'] }) {
  const sections = CONTENT_SECTIONS.filter((section) => section.group === group);
  const [active, setActive] = useState(sections[0].key);
  const [content, setContent] = useState<Record<string, ContentItem[]> | null>(null);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch('/api/admin/content')
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setContent(data.content);
      })
      .catch((error) => setStatus({ ok: false, text: error.message || 'Could not load the content.' }));
  }, []);

  // Warn before leaving with unsaved edits.
  const hasUnsaved = Object.values(dirty).some(Boolean);
  useEffect(() => {
    if (!hasUnsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [hasUnsaved]);

  const section = sections.find((s) => s.key === active)!;
  const items = content?.[active] ?? [];

  const change = (next: ContentItem[]) => {
    setContent((prev) => ({ ...prev, [active]: next }));
    setDirty((prev) => ({ ...prev, [active]: true }));
    setStatus(null);
  };

  const edit = (index: number, name: string, value: string) =>
    change(items.map((item, i) => (i === index ? { ...item, [name]: value } : item)));

  const move = (from: number, to: number) => {
    const next = [...items];
    [next[from], next[to]] = [next[to], next[from]];
    change(next);
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: active, items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setContent((prev) => ({ ...prev, [active]: data.items }));
      setDirty((prev) => ({ ...prev, [active]: false }));
      setStatus({ ok: true, text: 'Saved. The website now shows these changes.' });
    } catch (error) {
      setStatus({ ok: false, text: (error as Error).message || 'Could not save.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {sections.length > 1 && (
        <div className="flex flex-wrap gap-2" role="tablist">
          {sections.map((s) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={s.key === active}
              onClick={() => { setActive(s.key); setStatus(null); }}
              className={`admin-chip ${s.key === active ? 'admin-chip-active' : ''}`}
            >
              {s.label.replace('Home: ', '')}
              {dirty[s.key] && <span className="ml-1.5 text-amber-500" aria-label="unsaved changes">●</span>}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={save} className="card p-6 space-y-5">
        <div>
          <h2 className="font-display font-bold text-gray-900">{section.label}</h2>
          <p className="text-sm text-gray-500">{section.help}</p>
        </div>

        {!content && !status && <p className="text-sm text-gray-500">Loading…</p>}

        {content && items.map((item, index) => (
          <fieldset key={index} className={section.kind === 'list' ? 'rounded-xl border border-slate-200 bg-slate-50/60 p-4' : ''}>
            {section.kind === 'list' && (
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Item {index + 1}</span>
                <div className="flex gap-1">
                  <button type="button" className="admin-icon-btn" disabled={index === 0} onClick={() => move(index, index - 1)} aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
                  <button type="button" className="admin-icon-btn" disabled={index === items.length - 1} onClick={() => move(index, index + 1)} aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
                  <button type="button" className="admin-icon-btn text-red-600" onClick={() => change(items.filter((_, i) => i !== index))} aria-label="Remove item"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {section.fields.map((field) => (
                <label key={field.name} className={`block ${field.multiline || field.link ? 'sm:col-span-2' : ''}`}>
                  <span className="mb-1 block text-xs font-semibold text-gray-600">{field.label}</span>
                  {field.multiline ? (
                    <textarea rows={3} className="input-field text-sm" value={item[field.name] ?? ''} onChange={(e) => edit(index, field.name, e.target.value)} />
                  ) : (
                    <input className="input-field text-sm" value={item[field.name] ?? ''} onChange={(e) => edit(index, field.name, e.target.value)} />
                  )}
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        {content && section.kind === 'list' && (
          <button type="button" className="btn-secondary px-4 py-2 text-sm" onClick={() => change([...items, {}])}>
            <Plus className="h-4 w-4" /> Add item
          </button>
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
          <button type="submit" disabled={saving || !content} className="btn-primary px-6 py-2.5 text-sm">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save changes
          </button>
          {status && (
            <p role="status" className={`flex items-center gap-1.5 text-sm ${status.ok ? 'text-emerald-700' : 'text-red-600'}`}>
              {status.ok && <CheckCircle2 className="h-4 w-4" />} {status.text}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
