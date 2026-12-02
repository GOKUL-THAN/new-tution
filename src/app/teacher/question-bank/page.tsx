'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';

interface QuestionItem {
  id: string;
  text: string;
  type: string;
  difficulty: string;
  marks: number;
  isPublished: boolean;
  subject: { name: string } | null;
}

export default function TeacherQuestionBankPage() {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [text, setText] = useState('');
  const [difficulty, setDifficulty] = useState('MEDIUM');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIdx, setCorrectIdx] = useState(0);
  const [explanation, setExplanation] = useState('');

  const load = async () => {
    const res = await fetch('/api/question-bank');
    if (res.ok) {
      const data = await res.json();
      setQuestions(data.questions || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const opts = [optA, optB, optC, optD].map((t, idx) => ({
      text: t,
      isCorrect: idx === correctIdx,
      sortOrder: idx,
    }));
    const res = await fetch('/api/question-bank', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        type: 'SINGLE_MCQ',
        difficulty,
        marks: 4,
        negativeMarks: 1,
        explanation,
        options: opts,
      }),
    });
    if (res.ok) {
      setText('');
      setOptA('');
      setOptB('');
      setOptC('');
      setOptD('');
      setExplanation('');
      load();
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Faculty Question Bank</h1>
        <p className="text-sm text-gray-500 mt-1">Author questions with solutions for practice drills and mock exams.</p>
      </div>

      <form onSubmit={createQuestion} className="card p-6 space-y-3">
        <h2 className="font-display font-bold text-sm text-gray-900">Create New MCQ Question</h2>
        <textarea required rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder="Question statement..." className="input-field py-2 text-sm" />
        <div className="grid sm:grid-cols-2 gap-3">
          <input required value={optA} onChange={(e) => setOptA(e.target.value)} placeholder="Option A" className="input-field py-2 text-sm" />
          <input required value={optB} onChange={(e) => setOptB(e.target.value)} placeholder="Option B" className="input-field py-2 text-sm" />
          <input required value={optC} onChange={(e) => setOptC(e.target.value)} placeholder="Option C" className="input-field py-2 text-sm" />
          <input required value={optD} onChange={(e) => setOptD(e.target.value)} placeholder="Option D" className="input-field py-2 text-sm" />
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <select value={correctIdx} onChange={(e) => setCorrectIdx(Number(e.target.value))} className="input-field py-2 text-sm">
            <option value={0}>Correct: Option A</option>
            <option value={1}>Correct: Option B</option>
            <option value={2}>Correct: Option C</option>
            <option value={3}>Correct: Option D</option>
          </select>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="input-field py-2 text-sm">
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
            <option value="VERY_HARD">Very Hard</option>
          </select>
          <input value={explanation} onChange={(e) => setExplanation(e.target.value)} placeholder="Solution explanation" className="input-field py-2 text-sm" />
        </div>
        <button type="submit" className="btn-primary text-xs px-4 py-2"><Plus className="w-4 h-4" /> Save Question</button>
      </form>

      <div className="card divide-y divide-gray-100">
        {questions.map((q) => (
          <div key={q.id} className="p-4 text-sm">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>{q.subject?.name || 'General'} · {q.difficulty}</span>
              <span>{q.isPublished ? 'Published' : 'Draft'}</span>
            </div>
            <p className="text-gray-900">{q.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
