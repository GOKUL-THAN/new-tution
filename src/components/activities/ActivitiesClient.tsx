'use client';

import { useState } from 'react';
import { Calendar, MapPin, Users, Trophy, CheckCircle2, Loader2, X } from 'lucide-react';

export interface ActivityItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  eligibility: string | null;
  scheduleText: string | null;
  location: string | null;
  coordinator: string | null;
  capacity: number | null;
  registrationOpen: boolean;
  registeredCount: number;
}

const CATEGORIES = [
  'ALL',
  'SCIENCE_EXHIBITION',
  'MATH_COMPETITION',
  'SCIENCE_COMPETITION',
  'DEBATE',
  'QUIZ',
  'PUBLIC_SPEAKING',
  'CREATIVE_WRITING',
  'CODING',
  'ROBOTICS',
  'WORKSHOP',
  'SEMINAR',
  'CLUB',
  'CULTURAL',
  'SPORTS',
];

export default function ActivitiesClient({ activities }: { activities: ActivityItem[] }) {
  const [category, setCategory] = useState('ALL');
  const [selected, setSelected] = useState<ActivityItem | null>(null);
  const [form, setForm] = useState({ studentName: '', email: '', phone: '', grade: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const filtered = activities.filter((a) => category === 'ALL' || a.category === category);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activityId: selected.id, ...form }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not register.');
        return;
      }
      setSuccess(`Registered successfully for ${selected.title}! Reference: ${data.registration.id}`);
      setForm({ studentName: '', email: '', phone: '', grade: '', notes: '' });
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-wide py-12">
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              category === cat
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
            }`}
          >
            {cat === 'ALL' ? 'All Activities' : cat.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-10 text-center text-slate-500">
          No published activities in this category yet. Check back soon or explore all categories.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((a) => (
            <article key={a.id} className="card-hover p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="badge-primary text-[11px]">{a.category.replace(/_/g, ' ')}</span>
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    {a.registrationOpen ? 'Open' : 'Closed'}
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg text-slate-900 mb-2">{a.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{a.description}</p>
                <div className="space-y-1.5 text-xs text-slate-500 mb-5">
                  {a.scheduleText && (
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-600" /> {a.scheduleText}
                    </p>
                  )}
                  {a.location && (
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-brand-600" /> {a.location}
                    </p>
                  )}
                  {a.eligibility && (
                    <p className="flex items-center gap-2">
                      <Trophy className="w-3.5 h-3.5 text-brand-600" /> Eligibility: {a.eligibility}
                    </p>
                  )}
                  <p className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-brand-600" />
                    {a.registeredCount} registered{a.capacity ? ` / ${a.capacity} seats` : ''}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={!a.registrationOpen}
                onClick={() => {
                  setSelected(a);
                  setSuccess('');
                  setError('');
                }}
                className="btn-primary w-full py-2.5 text-xs"
              >
                {a.registrationOpen ? 'Register for Activity' : 'Registration Closed'}
              </button>
            </article>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-xs font-bold text-brand-700 uppercase">Activity Registration</p>
                <h3 className="font-display font-bold text-lg text-slate-900">{selected.title}</h3>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="p-1 text-slate-400 hover:text-slate-700" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>

            {success ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 space-y-3">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-5 h-5" /> Registration Confirmed
                </div>
                <p>{success}</p>
                <button type="button" onClick={() => setSelected(null)} className="btn-primary w-full py-2 text-xs">
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-3">
                {error && <div className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{error}</div>}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Student Name *</label>
                  <input
                    required
                    value={form.studentName}
                    onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                    className="input-field py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone *</label>
                    <input
                      required
                      minLength={10}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="input-field py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Class / Grade</label>
                    <input
                      value={form.grade}
                      onChange={(e) => setForm({ ...form, grade: e.target.value })}
                      placeholder="e.g. Class 9"
                      className="input-field py-2 text-sm"
                    />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full py-2.5 text-sm">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Confirm Registration'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
