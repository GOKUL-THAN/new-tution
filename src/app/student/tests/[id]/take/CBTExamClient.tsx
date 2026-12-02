'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, Flag, ChevronLeft, ChevronRight, CheckCircle2, Loader2, Eraser } from 'lucide-react';

interface QuestionOpt {
  id: string;
  text: string;
  sortOrder: number;
}

interface TestQuestionItem {
  id: string;
  number: number;
  sectionId: string | null;
  marks: number | null;
  negMarks: number | null;
  question: {
    id: string;
    text: string;
    type: string;
    difficulty: string;
    marks: number;
    negativeMarks: number;
    diagramUrl: string | null;
    hint: string | null;
    options: QuestionOpt[];
  };
}

interface TestPayload {
  id: string;
  title: string;
  durationMinutes: number;
  negativeMarking: boolean;
  sections: { id: string; title: string; number: number }[];
  questions: TestQuestionItem[];
}

interface LocalResponse {
  selectedIds: string[];
  answer: string;
  flagged: boolean;
  visited: boolean;
}

export default function CBTExamClient({ testId }: { testId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attemptId, setAttemptId] = useState('');
  const [test, setTest] = useState<TestPayload | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<number, LocalResponse>>({});
  const [secondsLeft, setSecondsLeft] = useState(3600);
  const [submitting, setSubmitting] = useState(false);
  const [savingMsg, setSavingMsg] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`/api/tests/${testId}/attempt`, { method: 'POST' });
        const data = await res.json();
        if (!res.ok) {
          if (active) setError(data.error || 'Could not start exam.');
          return;
        }
        if (!active) return;
        setAttemptId(data.attempt.id);
        setTest(data.test);

        const elapsed = Math.floor(
          (Date.now() - new Date(data.attempt.startedAt).getTime()) / 1000
        );
        const totalSec = (data.test.durationMinutes || 60) * 60;
        setSecondsLeft(Math.max(10, totalSec - elapsed));

        const initMap: Record<number, LocalResponse> = {};
        for (const r of data.attempt.responses || []) {
          initMap[r.questionNum] = {
            selectedIds: r.selectedIds || [],
            answer: r.answer || '',
            flagged: Boolean(r.flagged),
            visited: true,
          };
        }
        if (data.test.questions?.[0]) {
          const firstNum = data.test.questions[0].number;
          if (!initMap[firstNum]) {
            initMap[firstNum] = { selectedIds: [], answer: '', flagged: false, visited: true };
          }
        }
        setResponses(initMap);
      } catch {
        if (active) setError('Network error loading examination.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [testId]);

  const submitExam = useCallback(async () => {
    if (!attemptId || !test || submitting) return;
    setSubmitting(true);
    try {
      const payload = test.questions.map((tq) => {
        const r = responses[tq.number];
        return {
          questionNum: tq.number,
          selectedIds: r?.selectedIds || [],
          answer: r?.answer || null,
          flagged: r?.flagged || false,
        };
      });
      const totalSec = (test.durationMinutes || 60) * 60;
      const res = await fetch(`/api/attempts/${attemptId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timeSpentSec: Math.max(1, totalSec - secondsLeft),
          responses: payload,
        }),
      });
      if (res.ok) {
        router.push(`/student/results/${attemptId}`);
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || 'Submission failed.');
        setSubmitting(false);
      }
    } catch {
      setError('Network error submitting exam.');
      setSubmitting(false);
    }
  }, [attemptId, test, submitting, responses, secondsLeft, router]);

  useEffect(() => {
    if (loading || !test || submitting) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, test, submitting, submitExam]);

  const persistResponse = async (questionNum: number, resp: LocalResponse) => {
    if (!attemptId) return;
    setSavingMsg('Saving...');
    try {
      await fetch(`/api/attempts/${attemptId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionNum,
          selectedIds: resp.selectedIds,
          answer: resp.answer || null,
          flagged: resp.flagged,
        }),
      });
      setSavingMsg('Saved');
    } catch {
      setSavingMsg('Offline — retry on submit');
    }
  };

  if (loading) {
    return (
      <div className="card p-12 text-center">
        <Loader2 className="w-8 h-8 animate-spin text-brand-600 mx-auto mb-3" />
        <p className="text-sm text-gray-600">Loading examination environment...</p>
      </div>
    );
  }

  if (error || !test || test.questions.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="font-semibold text-red-700">{error || 'This test has no questions yet.'}</p>
      </div>
    );
  }

  const questions = test.questions;
  const activeTq = questions[currentIdx];
  const qNum = activeTq.number;
  const curResp = responses[qNum] ?? { selectedIds: [], answer: '', flagged: false, visited: true };

  const updateCurrent = (patch: Partial<LocalResponse>, autoSave = true) => {
    const next: LocalResponse = { ...curResp, ...patch, visited: true };
    setResponses((prev) => ({ ...prev, [qNum]: next }));
    if (autoSave) persistResponse(qNum, next);
  };

  const toggleOption = (optId: string) => {
    if (activeTq.question.type === 'MULTI_MCQ') {
      const exists = curResp.selectedIds.includes(optId);
      const nextIds = exists
        ? curResp.selectedIds.filter((x) => x !== optId)
        : [...curResp.selectedIds, optId];
      updateCurrent({ selectedIds: nextIds });
    } else {
      updateCurrent({ selectedIds: [optId] });
    }
  };

  const goToIndex = (idx: number) => {
    const targetNum = questions[idx].number;
    setResponses((prev) => ({
      ...prev,
      [targetNum]: prev[targetNum] ?? { selectedIds: [], answer: '', flagged: false, visited: true },
    }));
    setCurrentIdx(idx);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const isTextType = ['NUMERICAL', 'INTEGER', 'SHORT_ANSWER'].includes(activeTq.question.type);

  return (
    <div className="space-y-4">
      <div className="card p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-gray-900 text-lg">{test.title}</h1>
          <p className="text-xs text-gray-500">
            Question {currentIdx + 1} of {questions.length} · {savingMsg || 'Auto-save active'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className={`px-4 py-2 rounded-xl font-mono font-bold text-sm flex items-center gap-2 ${
            secondsLeft < 300 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-900'
          }`}>
            <Clock className="w-4 h-4" />
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={submitExam}
            className="btn-primary px-5 py-2.5 text-xs bg-emerald-600 hover:bg-emerald-700"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : (
              <>
                <CheckCircle2 className="w-4 h-4" /> Submit Test
              </>
            )}
          </button>
        </div>
      </div>

      {test.sections.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {test.sections.map((sec) => {
            const firstIdx = questions.findIndex((q) => q.sectionId === sec.id);
            const isCurrentSec = activeTq.sectionId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => firstIdx >= 0 && goToIndex(firstIdx)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border ${
                  isCurrentSec
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {sec.title}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6 space-y-6">
          <div className="flex items-center justify-between text-xs text-gray-500 border-b border-gray-100 pb-3">
            <span className="font-bold text-brand-700">
              Q{qNum} · {activeTq.question.type.replace(/_/g, ' ')}
            </span>
            <span>
              +{activeTq.marks ?? activeTq.question.marks} marks
              {test.negativeMarking ? ` / -${activeTq.negMarks ?? activeTq.question.negativeMarks}` : ''}
            </span>
          </div>

          <p className="text-base font-medium text-gray-900 leading-relaxed whitespace-pre-line">
            {activeTq.question.text}
          </p>

          {isTextType ? (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-2">Enter Numerical / Short Answer</label>
              <input
                type="text"
                value={curResp.answer}
                onChange={(e) => updateCurrent({ answer: e.target.value }, false)}
                onBlur={() => persistResponse(qNum, curResp)}
                placeholder="Type your answer..."
                className="input-field max-w-sm"
              />
            </div>
          ) : (
            <div className="space-y-2.5">
              {activeTq.question.options.map((opt, idx) => {
                const picked = curResp.selectedIds.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleOption(opt.id)}
                    className={`w-full text-left p-4 rounded-xl border text-sm flex items-start gap-3 transition ${
                      picked
                        ? 'bg-brand-50 border-brand-500 text-brand-900 font-semibold'
                        : 'bg-white border-gray-200 hover:border-brand-300 text-gray-800'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs shrink-0 ${
                      picked ? 'bg-brand-600 text-white border-brand-600' : 'border-gray-300 text-gray-500'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateCurrent({ flagged: !curResp.flagged })}
                className={`btn text-xs px-3.5 py-2 border ${
                  curResp.flagged
                    ? 'bg-amber-100 border-amber-400 text-amber-900'
                    : 'bg-white border-gray-200 text-gray-600'
                }`}
              >
                <Flag className="w-3.5 h-3.5" /> {curResp.flagged ? 'Marked for Review' : 'Mark for Review'}
              </button>
              <button
                type="button"
                onClick={() => updateCurrent({ selectedIds: [], answer: '' })}
                className="btn text-xs px-3.5 py-2 border bg-white border-gray-200 text-gray-600"
              >
                <Eraser className="w-3.5 h-3.5" /> Clear
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => goToIndex(currentIdx - 1)}
                className="btn-secondary text-xs px-3.5 py-2 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                disabled={currentIdx === questions.length - 1}
                onClick={() => {
                  persistResponse(qNum, curResp);
                  goToIndex(currentIdx + 1);
                }}
                className="btn-primary text-xs px-4 py-2 disabled:opacity-40"
              >
                Save &amp; Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <aside className="card p-5 h-fit space-y-4">
          <h2 className="font-display font-bold text-gray-900 text-sm">Question Palette</h2>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const r = responses[q.number];
              const answered = Boolean(r && (r.selectedIds.length > 0 || r.answer.trim().length > 0));
              const flagged = Boolean(r?.flagged);
              const visited = Boolean(r?.visited);
              const isCur = idx === currentIdx;

              let cls = 'bg-gray-100 text-gray-600 border-gray-200';
              if (flagged && answered) cls = 'bg-violet-600 text-white border-violet-600';
              else if (flagged) cls = 'bg-amber-400 text-slate-900 border-amber-500';
              else if (answered) cls = 'bg-emerald-600 text-white border-emerald-600';
              else if (visited) cls = 'bg-rose-100 text-rose-700 border-rose-300';

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  className={`h-10 rounded-lg border text-xs font-bold transition ${cls} ${
                    isCur ? 'ring-2 ring-brand-600 ring-offset-1' : ''
                  }`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-600 pt-3 border-t border-gray-100">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-600" /> Answered</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-400" /> Review</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-rose-200" /> Visited</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-gray-200" /> Not Visited</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
