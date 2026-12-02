'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';

interface TestItem {
  id: string;
  title: string;
  testType: string;
  durationMinutes: number;
  totalMarks: number;
  isPublished: boolean;
  _count: { questions: number; attempts: number };
}

export default function TeacherTestsPage() {
  const [tests, setTests] = useState<TestItem[]>([]);
  const [title, setTitle] = useState('');
  const [testType, setTestType] = useState('CHAPTER_TEST');
  const [durationMinutes, setDurationMinutes] = useState(45);

  const load = async () => {
    const res = await fetch('/api/tests');
    if (res.ok) {
      const data = await res.json();
      setTests(data.tests || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createTest = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/tests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, testType, durationMinutes: Number(durationMinutes) }),
    });
    if (res.ok) {
      setTitle('');
      load();
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Tests &amp; Assessments</h1>
        <p className="text-sm text-gray-500 mt-1">Create chapter tests, subject tests, and mock exams.</p>
      </div>

      <form onSubmit={createTest} className="card p-5 grid sm:grid-cols-4 gap-3 items-end">
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Test title" className="input-field py-2 text-sm sm:col-span-2" />
        <select value={testType} onChange={(e) => setTestType(e.target.value)} className="input-field py-2 text-sm">
          <option value="CHAPTER_TEST">Chapter Test</option>
          <option value="SUBJECT_TEST">Subject Test</option>
          <option value="MOCK_TEST">Mock Test</option>
          <option value="DIAGNOSTIC">Diagnostic</option>
        </select>
        <div className="flex gap-2">
          <input type="number" min={5} value={durationMinutes} onChange={(e) => setDurationMinutes(Number(e.target.value))} className="input-field py-2 text-sm max-w-[90px]" />
          <button type="submit" className="btn-primary py-2 px-4 text-xs"><Plus className="w-4 h-4" /> Create</button>
        </div>
      </form>

      <div className="card divide-y divide-gray-100">
        {tests.map((t) => (
          <div key={t.id} className="p-4 flex items-center justify-between text-sm">
            <div>
              <p className="font-semibold text-gray-900">{t.title}</p>
              <p className="text-xs text-gray-500">{t.testType} · {t.durationMinutes} min · {t._count.questions} questions · {t._count.attempts} attempts</p>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${t.isPublished ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
              {t.isPublished ? 'Published' : 'Draft'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
