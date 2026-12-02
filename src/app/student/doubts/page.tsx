'use client';

import { useEffect, useState } from 'react';
import { HelpCircle, Sparkles, Send, Loader2, AlertCircle } from 'lucide-react';

interface DoubtItem {
  id: string;
  title: string;
  description: string;
  subjectName: string | null;
  status: string;
  createdAt: string;
  replies: { id: string; content: string; user: { firstName: string; lastName: string; role: string } }[];
}

export default function StudentDoubtsPage() {
  const [doubts, setDoubts] = useState<DoubtItem[]>([]);
  const [form, setForm] = useState({ title: '', subjectName: 'Physics', description: '' });
  const [saving, setSaving] = useState(false);

  const [aiMode, setAiMode] = useState<'DOUBT' | 'STUDY_PLAN' | 'FLASHCARDS'>('DOUBT');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiSubject, setAiSubject] = useState('Physics');
  const [aiResponse, setAiResponse] = useState<{ answer: string; disclaimer: string } | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const loadDoubts = async () => {
    const res = await fetch('/api/student/doubts');
    if (res.ok) {
      const data = await res.json();
      setDoubts(data.doubts || []);
    }
  };

  useEffect(() => {
    loadDoubts();
  }, []);

  const submitDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/student/doubts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm({ title: '', subjectName: 'Physics', description: '' });
        loadDoubts();
      }
    } finally {
      setSaving(false);
    }
  };

  const askAi = async (e: React.FormEvent) => {
    e.preventDefault();
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: aiMode, prompt: aiPrompt, subject: aiSubject }),
      });
      const data = await res.json();
      if (res.ok) setAiResponse(data);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Doubt Support &amp; AI Study Assistant</h1>
        <p className="text-sm text-gray-500 mt-1">Submit questions to subject faculty or get structured concept hints instantly.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <h2 className="font-display font-bold text-gray-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-brand-600" /> Ask a Faculty Member
          </h2>
          <form onSubmit={submitDoubt} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Topic / Question title"
                className="input-field py-2 text-sm"
              />
              <select
                value={form.subjectName}
                onChange={(e) => setForm({ ...form, subjectName: e.target.value })}
                className="input-field py-2 text-sm"
              >
                <option>Physics</option>
                <option>Chemistry</option>
                <option>Mathematics</option>
                <option>Biology</option>
                <option>English</option>
                <option>Tamil</option>
              </select>
            </div>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe your doubt and where you got stuck..."
              className="input-field text-sm"
            />
            <button type="submit" disabled={saving} className="btn-primary text-xs px-5 py-2.5">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-3.5 h-3.5" /> Submit Doubt</>}
            </button>
          </form>

          <div className="pt-4 border-t border-gray-100 space-y-3">
            <h3 className="font-semibold text-xs text-gray-500 uppercase">Your Doubts ({doubts.length})</h3>
            {doubts.map((d) => (
              <div key={d.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-900">{d.title}</span>
                  <span className="badge-primary text-[10px]">{d.status}</span>
                </div>
                <p className="text-xs text-gray-600">{d.description}</p>
                {d.replies.map((r) => (
                  <div key={r.id} className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs">
                    <span className="font-bold text-brand-700">{r.user.firstName} ({r.user.role}): </span>
                    <span className="text-gray-700">{r.content}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6 space-y-4 h-fit">
          <h2 className="font-display font-bold text-gray-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" /> AI Study Assistant (Guided)
          </h2>
          <form onSubmit={askAi} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <select value={aiMode} onChange={(e) => setAiMode(e.target.value as typeof aiMode)} className="input-field py-2 text-sm">
                <option value="DOUBT">Concept Explanation</option>
                <option value="STUDY_PLAN">Study Plan Guidance</option>
                <option value="FLASHCARDS">Flashcard Generator</option>
              </select>
              <select value={aiSubject} onChange={(e) => setAiSubject(e.target.value)} className="input-field py-2 text-sm">
                <option>Physics</option>
                <option>Chemistry</option>
                <option>Mathematics</option>
                <option>Biology</option>
                <option>English</option>
              </select>
            </div>
            <textarea
              required
              rows={3}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Ask a conceptual question or request flashcards for a chapter..."
              className="input-field text-sm"
            />
            <button type="submit" disabled={aiLoading} className="btn-secondary text-xs px-5 py-2.5">
              {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Get Study Guidance'}
            </button>
          </form>

          {aiResponse && (
            <div className="space-y-2 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 whitespace-pre-line leading-relaxed">
                {aiResponse.answer}
              </div>
              <p className="text-[11px] text-amber-700 flex items-start gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                {aiResponse.disclaimer}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
