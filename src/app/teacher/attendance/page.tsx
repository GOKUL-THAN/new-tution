'use client';

import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';

interface StudentRow {
  id: string;
  user: { firstName: string; lastName: string; email: string };
}

interface BatchItem {
  id: string;
  name: string;
  code: string;
  mode: string;
}

interface RecentRec {
  id: string;
  date: string;
  sessionName: string | null;
  mode: string;
  status: string;
  student: { user: { firstName: string; lastName: string } };
  batch: { name: string } | null;
}

export default function TeacherAttendancePage() {
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [batches, setBatches] = useState<BatchItem[]>([]);
  const [recent, setRecent] = useState<RecentRec[]>([]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [sessionName, setSessionName] = useState('Evening Batch');
  const [batchId, setBatchId] = useState('');
  const [mode, setMode] = useState<'OFFLINE' | 'ONLINE'>('OFFLINE');
  const [statuses, setStatuses] = useState<Record<string, 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED'>>({});
  const [savedMsg, setSavedMsg] = useState('');

  const load = async () => {
    const res = await fetch('/api/teacher/attendance');
    if (res.ok) {
      const data = await res.json();
      setStudents(data.students || []);
      setBatches(data.batches || []);
      setRecent(data.recentRecords || []);
      const init: Record<string, 'PRESENT'> = {};
      for (const s of data.students || []) init[s.id] = 'PRESENT';
      setStatuses(init);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submitAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg('');
    const records = students.map((s) => ({
      studentId: s.id,
      status: statuses[s.id] || 'PRESENT',
    }));
    if (records.length === 0) return;

    const res = await fetch('/api/teacher/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, sessionName, batchId: batchId || null, mode, records }),
    });
    if (res.ok) {
      setSavedMsg('Attendance saved and parent absence notifications triggered.');
      load();
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Attendance Marking</h1>
        <p className="text-sm text-gray-500 mt-1">Record online and offline classroom attendance without mixing batch modes.</p>
      </div>

      <form onSubmit={submitAttendance} className="card p-6 space-y-4">
        <div className="grid sm:grid-cols-4 gap-3">
          <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="input-field py-2 text-sm" />
          <input required value={sessionName} onChange={(e) => setSessionName(e.target.value)} placeholder="Session name" className="input-field py-2 text-sm" />
          <select value={batchId} onChange={(e) => setBatchId(e.target.value)} className="input-field py-2 text-sm">
            <option value="">All Students / General</option>
            {batches.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.mode})</option>)}
          </select>
          <select value={mode} onChange={(e) => setMode(e.target.value as 'OFFLINE' | 'ONLINE')} className="input-field py-2 text-sm">
            <option value="OFFLINE">Offline Classroom</option>
            <option value="ONLINE">Online Live Session</option>
          </select>
        </div>

        {savedMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {savedMsg}
          </div>
        )}

        <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
          {students.map((s) => (
            <div key={s.id} className="p-3 flex flex-wrap items-center justify-between gap-2 bg-white">
              <div>
                <p className="font-medium text-sm text-gray-900">{s.user.firstName} {s.user.lastName}</p>
                <p className="text-xs text-gray-400">{s.user.email}</p>
              </div>
              <div className="flex gap-1.5">
                {(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatuses((prev) => ({ ...prev, [s.id]: st }))}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                      statuses[s.id] === st
                        ? st === 'PRESENT'
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : st === 'ABSENT'
                          ? 'bg-red-600 text-white border-red-600'
                          : 'bg-amber-500 text-white border-amber-500'
                        : 'bg-white text-gray-600 border-gray-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button type="submit" className="btn-primary px-6 py-2.5 text-sm">Save Attendance</button>
      </form>

      <div className="card p-5 space-y-3">
        <h2 className="font-display font-bold text-sm text-gray-900 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-600" /> Recent Attendance Logs
        </h2>
        <div className="divide-y divide-gray-100 text-xs">
          {recent.slice(0, 15).map((r) => (
            <div key={r.id} className="py-2 flex justify-between items-center">
              <span>{r.student.user.firstName} {r.student.user.lastName} · {r.sessionName} ({r.mode})</span>
              <span className="font-bold">{r.status} · {new Date(r.date).toLocaleDateString('en-IN')}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
