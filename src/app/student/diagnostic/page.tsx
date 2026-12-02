'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ClipboardCheck, CheckCircle2, AlertTriangle, Loader2, ArrowRight, RotateCcw } from 'lucide-react';

interface DiagQ {
  id: string;
  text: string;
  type: string;
  subject: { name: string; slug: string } | null;
  options: { id: string; text: string }[];
}

interface DiagReport {
  id: string;
  examCategory: string;
  subjects: string[];
  totalQuestions: number;
  correctCount: number;
  score: number;
  percentage: number;
  subjectBreakdown: Record<string, { total: number; correct: number; score: number; maxScore: number }>;
  weakTopics: string[];
  strongTopics: string[];
  recommendations: {
    summary: string;
    retestInDays: number;
    recommendedTopics: string[];
    suggestedCourses: { id: string; title: string; slug: string }[];
    suggestedExercises: string[];
  };
  createdAt: string;
}

const SUBJECT_CHOICES = [
  { slug: 'physics', label: 'Physics' },
  { slug: 'chemistry', label: 'Chemistry' },
  { slug: 'mathematics', label: 'Mathematics' },
  { slug: 'biology', label: 'Biology' },
  { slug: 'english', label: 'English' },
];

export default function StudentDiagnosticPage() {
  const [step, setStep] = useState<'SETUP' | 'TEST' | 'REPORT'>('SETUP');
  const [examCategory, setExamCategory] = useState('JEE_MAIN');
  const [board, setBoard] = useState('CBSE');
  const [classGrade, setClassGrade] = useState('Class 11');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['physics', 'chemistry', 'mathematics']);
  const [questions, setQuestions] = useState<DiagQ[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [reports, setReports] = useState<DiagReport[]>([]);
  const [activeReport, setActiveReport] = useState<DiagReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [startedAt, setStartedAt] = useState(Date.now());

  const loadHistory = async () => {
    const res = await fetch('/api/student/diagnostic');
    if (res.ok) {
      const data = await res.json();
      setReports(data.reports || []);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const toggleSubject = (slug: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(slug) ? (prev.length > 1 ? prev.filter((s) => s !== slug) : prev) : [...prev, slug]
    );
  };

  const startDiagnostic = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/student/diagnostic?mode=questions&subjects=${selectedSubjects.join(',')}`);
      const data = await res.json();
      setQuestions(data.questions || []);
      setAnswers({});
      setStartedAt(Date.now());
      setStep('TEST');
    } finally {
      setLoading(false);
    }
  };

  const submitDiagnostic = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/student/diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          examCategory,
          academicProfile: { board, classGrade },
          subjects: selectedSubjects,
          timeSpentSec: Math.max(1, Math.round((Date.now() - startedAt) / 1000)),
          answers: questions.map((q) => ({
            questionId: q.id,
            selectedOptionId: answers[q.id] || null,
          })),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setActiveReport(data.report);
        setStep('REPORT');
        loadHistory();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Diagnostic Assessment &amp; Roadmap</h1>
          <p className="text-sm text-gray-500 mt-1">Discover strengths, pinpoint weak chapters, and generate your study roadmap.</p>
        </div>
        {step !== 'SETUP' && (
          <button type="button" onClick={() => setStep('SETUP')} className="btn-secondary text-xs px-4 py-2">
            <RotateCcw className="w-3.5 h-3.5" /> New Diagnostic
          </button>
        )}
      </div>

      {step === 'SETUP' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 card p-6 space-y-5">
            <h2 className="font-display font-bold text-lg text-gray-900">1. Academic Profile &amp; Target Exam</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Board</label>
                <select value={board} onChange={(e) => setBoard(e.target.value)} className="input-field py-2 text-sm">
                  <option>CBSE</option>
                  <option>ICSE / ISC</option>
                  <option>TN State Board</option>
                  <option>IB / IGCSE</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Class</label>
                <select value={classGrade} onChange={(e) => setClassGrade(e.target.value)} className="input-field py-2 text-sm">
                  {[6, 7, 8, 9, 10, 11, 12].map((n) => (
                    <option key={n}>Class {n}</option>
                  ))}
                  <option>Dropper / Repeat</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Target Exam</label>
                <select value={examCategory} onChange={(e) => setExamCategory(e.target.value)} className="input-field py-2 text-sm">
                  <option value="JEE_MAIN">JEE Main</option>
                  <option value="JEE_ADVANCED">JEE Advanced</option>
                  <option value="NEET_UG">NEET UG</option>
                  <option value="SCHOOL_BOARD">Board Foundation</option>
                  <option value="CUET_UG">CUET UG</option>
                </select>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-600 mb-2">2. Select Subjects</p>
              <div className="flex flex-wrap gap-2">
                {SUBJECT_CHOICES.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => toggleSubject(s.slug)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                      selectedSubjects.includes(s.slug)
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-gray-600 border-gray-200'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" disabled={loading} onClick={startDiagnostic} className="btn-primary px-6 py-3 text-sm">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                <>
                  Start Diagnostic Assessment <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          <aside className="card p-5 space-y-3">
            <h2 className="font-display font-bold text-sm text-gray-900">Past Diagnostic Reports</h2>
            {reports.length === 0 ? (
              <p className="text-xs text-gray-500">No diagnostic attempts yet.</p>
            ) : (
              <div className="space-y-2">
                {reports.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setActiveReport(r);
                      setStep('REPORT');
                    }}
                    className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100 text-xs"
                  >
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{r.examCategory.replace(/_/g, ' ')}</span>
                      <span className="text-brand-700">{r.percentage}%</span>
                    </div>
                    <p className="text-gray-500 mt-0.5">
                      {r.correctCount}/{r.totalQuestions} correct · {new Date(r.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}

      {step === 'TEST' && (
        <div className="space-y-4">
          {questions.length === 0 ? (
            <div className="card p-8 text-center text-gray-600">
              No published diagnostic questions found for those subjects yet. Try selecting Physics, Chemistry, or Mathematics.
            </div>
          ) : (
            <>
              {questions.map((q, idx) => (
                <div key={q.id} className="card p-5 space-y-3">
                  <p className="text-xs font-bold text-brand-700">
                    Q{idx + 1} · {q.subject?.name || 'General'}
                  </p>
                  <p className="text-sm font-medium text-gray-900">{q.text}</p>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        className={`text-left p-3 rounded-xl border text-xs ${
                          answers[q.id] === opt.id
                            ? 'bg-brand-50 border-brand-500 text-brand-900 font-semibold'
                            : 'bg-white border-gray-200 text-gray-700'
                        }`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button type="button" disabled={loading} onClick={submitDiagnostic} className="btn-primary px-8 py-3 text-sm">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit & Generate Roadmap'}
              </button>
            </>
          )}
        </div>
      )}

      {step === 'REPORT' && activeReport && (
        <div className="space-y-6">
          <div className="card p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase text-brand-700">Diagnostic Performance Report</p>
                <h2 className="text-2xl font-display font-bold text-gray-900">
                  {activeReport.correctCount} / {activeReport.totalQuestions} Correct ({activeReport.percentage}%)
                </h2>
              </div>
              <span className="badge-primary text-xs">
                Recommended Retest: Every {activeReport.recommendations.retestInDays} days
              </span>
            </div>
            <p className="text-sm text-gray-700 bg-slate-50 p-4 rounded-xl border border-slate-100">
              {activeReport.recommendations.summary}
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {Object.entries(activeReport.subjectBreakdown || {}).map(([subj, stat]) => (
                <div key={subj} className="p-4 rounded-xl border border-gray-200 bg-white">
                  <p className="font-bold text-gray-900 text-sm">{subj}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {stat.correct}/{stat.total} correct ({stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0}%)
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-6 space-y-3">
              <h3 className="font-display font-bold text-emerald-800 flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4" /> Strength Areas
              </h3>
              {activeReport.strongTopics.length === 0 ? (
                <p className="text-xs text-gray-500">Complete more drills to build strong topic areas.</p>
              ) : (
                <ul className="space-y-1.5 text-xs text-gray-700">
                  {activeReport.strongTopics.map((t) => <li key={t}>• {t}</li>)}
                </ul>
              )}
            </div>

            <div className="card p-6 space-y-3">
              <h3 className="font-display font-bold text-amber-800 flex items-center gap-2 text-sm">
                <AlertTriangle className="w-4 h-4" /> Priority Focus Areas
              </h3>
              {activeReport.weakTopics.length === 0 ? (
                <p className="text-xs text-gray-500">Great accuracy! Move to Hard-level mock tests.</p>
              ) : (
                <ul className="space-y-1.5 text-xs text-gray-700">
                  {activeReport.weakTopics.map((t) => <li key={t}>• {t}</li>)}
                </ul>
              )}
            </div>
          </div>

          {activeReport.recommendations.suggestedCourses?.length > 0 && (
            <div className="card p-6 space-y-4">
              <h3 className="font-display font-bold text-gray-900 text-base flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5 text-brand-600" /> Personalised Course &amp; Practice Recommendations
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {activeReport.recommendations.suggestedCourses.map((c) => (
                  <Link key={c.id} href={`/courses/${c.slug}`} className="p-4 rounded-xl border border-slate-200 hover:border-brand-400 flex items-center justify-between">
                    <span className="font-semibold text-sm text-gray-900">{c.title}</span>
                    <ArrowRight className="w-4 h-4 text-brand-600" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
