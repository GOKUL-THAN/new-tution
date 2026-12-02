'use client';

import { useEffect, useState } from 'react';
import { Video, Plus } from 'lucide-react';

interface LiveItem {
  id: string;
  title: string;
  provider: string | null;
  meetingUrl: string | null;
  recordingUrl: string | null;
  startTime: string;
  endTime: string;
  status: string;
}

export default function TeacherClassesPage() {
  const [sessions, setSessions] = useState<LiveItem[]>([]);
  const [form, setForm] = useState({ title: '', provider: 'Google Meet', meetingUrl: '', startTime: '', endTime: '' });

  const load = async () => {
    const res = await fetch('/api/teacher/live-sessions');
    if (res.ok) {
      const data = await res.json();
      setSessions(data.sessions || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createSession = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/teacher/live-sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ title: '', provider: 'Google Meet', meetingUrl: '', startTime: '', endTime: '' });
      load();
    }
  };

  const markStatus = async (id: string, status: string) => {
    await fetch('/api/teacher/live-sessions', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    load();
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Live Classes &amp; Recordings</h1>
        <p className="text-sm text-gray-500 mt-1">Schedule online sessions and manage recording links.</p>
      </div>

      <form onSubmit={createSession} className="card p-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 items-end">
        <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Session title" className="input-field py-2 text-sm" />
        <input type="url" value={form.meetingUrl} onChange={(e) => setForm({ ...form, meetingUrl: e.target.value })} placeholder="Meeting URL (Meet/Zoom)" className="input-field py-2 text-sm" />
        <input type="datetime-local" required value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} className="input-field py-2 text-sm" />
        <input type="datetime-local" required value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} className="input-field py-2 text-sm" />
        <select value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} className="input-field py-2 text-sm">
          <option>Google Meet</option>
          <option>Zoom</option>
          <option>GMA Live Room</option>
        </select>
        <button type="submit" className="btn-primary py-2.5 text-xs"><Plus className="w-4 h-4" /> Schedule Class</button>
      </form>

      <div className="space-y-3">
        {sessions.length === 0 ? (
          <div className="card p-10 text-center text-gray-500">
            <Video className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
            No live sessions scheduled yet.
          </div>
        ) : (
          sessions.map((s) => (
            <div key={s.id} className="card p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-semibold text-gray-900 text-sm">{s.title}</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {new Date(s.startTime).toLocaleString('en-IN')} · {s.provider} · {s.status}
                </p>
                {s.meetingUrl && (
                  <a href={s.meetingUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-brand-700 hover:underline">
                    Meeting Link →
                  </a>
                )}
              </div>
              <div className="flex gap-2">
                {s.status === 'SCHEDULED' && (
                  <button type="button" onClick={() => markStatus(s.id, 'LIVE')} className="btn-primary text-xs px-3 py-1.5">Go Live</button>
                )}
                {s.status !== 'COMPLETED' && (
                  <button type="button" onClick={() => markStatus(s.id, 'COMPLETED')} className="btn-secondary text-xs px-3 py-1.5">Mark Completed</button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
