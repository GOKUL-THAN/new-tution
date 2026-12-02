'use client';

import { useEffect, useState } from 'react';
import { Plus, CheckCircle2 } from 'lucide-react';

interface SubmissionItem {
  id: string;
  content: string | null;
  fileUrl: string | null;
  marks: number | null;
  feedback: string | null;
  status: string;
  user: { firstName: string; lastName: string; email: string };
}

interface AssignmentItem {
  id: string;
  title: string;
  subjectName: string | null;
  totalMarks: number | null;
  dueDate: string | null;
  submissions: SubmissionItem[];
}

export default function TeacherAssignmentsPage() {
  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);
  const [form, setForm] = useState({ title: '', subjectName: 'Physics', totalMarks: 20, dueDate: '', instructions: '' });
  const [gradeMap, setGradeMap] = useState<Record<string, { marks: number; feedback: string }>>({});

  const load = async () => {
    const res = await fetch('/api/teacher/assignments');
    if (res.ok) {
      const data = await res.json();
      setAssignments(data.assignments || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/teacher/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, totalMarks: Number(form.totalMarks) }),
    });
    if (res.ok) {
      setForm({ title: '', subjectName: 'Physics', totalMarks: 20, dueDate: '', instructions: '' });
      load();
    }
  };

  const gradeSubmission = async (submissionId: string) => {
    const g = gradeMap[submissionId] ?? { marks: 10, feedback: '' };
    const res = await fetch('/api/teacher/assignments', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ submissionId, marks: Number(g.marks), feedback: g.feedback }),
    });
    if (res.ok) load();
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Assignments &amp; Grading</h1>
        <p className="text-sm text-gray-500 mt-1">Publish assignments and evaluate student submissions.</p>
      </div>

      <form onSubmit={createAssignment} className="card p-5 space-y-3">
        <h2 className="font-display font-bold text-sm text-gray-900">Create Assignment</h2>
        <div className="grid sm:grid-cols-4 gap-3">
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Assignment title" className="input-field py-2 text-sm sm:col-span-2" />
          <input value={form.subjectName} onChange={(e) => setForm({ ...form, subjectName: e.target.value })} placeholder="Subject" className="input-field py-2 text-sm" />
          <input type="number" min={1} value={form.totalMarks} onChange={(e) => setForm({ ...form, totalMarks: Number(e.target.value) })} placeholder="Marks" className="input-field py-2 text-sm" />
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <textarea rows={2} value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} placeholder="Instructions..." className="input-field py-2 text-sm sm:col-span-2" />
          <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className="input-field py-2 text-sm" />
        </div>
        <button type="submit" className="btn-primary text-xs px-4 py-2"><Plus className="w-4 h-4" /> Publish Assignment</button>
      </form>

      <div className="space-y-4">
        {assignments.map((a) => (
          <div key={a.id} className="card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-gray-900">{a.title}</h3>
                <p className="text-xs text-gray-500">{a.subjectName} · {a.totalMarks} marks · {a.submissions.length} submissions</p>
              </div>
            </div>
            {a.submissions.map((s) => (
              <div key={s.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between font-bold text-gray-900">
                  <span>{s.user.firstName} {s.user.lastName} ({s.user.email})</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {s.status} {s.marks !== null ? `(${s.marks}/${a.totalMarks})` : ''}
                  </span>
                </div>
                <p className="text-gray-700">{s.content}</p>
                {s.fileUrl && <a href={s.fileUrl} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline">Attachment</a>}
                <div className="flex flex-wrap gap-2 pt-2">
                  <input
                    type="number"
                    min={0}
                    max={a.totalMarks ?? 100}
                    placeholder="Marks"
                    value={gradeMap[s.id]?.marks ?? s.marks ?? ''}
                    onChange={(e) => setGradeMap({ ...gradeMap, [s.id]: { marks: Number(e.target.value), feedback: gradeMap[s.id]?.feedback ?? s.feedback ?? '' } })}
                    className="input-field max-w-[100px] py-1.5 text-xs"
                  />
                  <input
                    placeholder="Feedback..."
                    value={gradeMap[s.id]?.feedback ?? s.feedback ?? ''}
                    onChange={(e) => setGradeMap({ ...gradeMap, [s.id]: { marks: gradeMap[s.id]?.marks ?? s.marks ?? 0, feedback: e.target.value } })}
                    className="input-field flex-1 py-1.5 text-xs"
                  />
                  <button type="button" onClick={() => gradeSubmission(s.id)} className="btn-primary py-1.5 px-3 text-xs">Save Grade</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
