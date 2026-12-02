'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { LanguageProfile } from '@/data/languages';
import { Volume2, CheckCircle2, BookOpen, MessageCircle, Award, ArrowRight, Clock, Users } from 'lucide-react';

export default function LanguageDetailClient({ profile }: { profile: LanguageProfile }) {
  const [selectedCode, setSelectedCode] = useState(profile.tracks[0]?.code || '');
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});
  const [pickedQuiz, setPickedQuiz] = useState<Record<number, number>>({});

  const activeTrack = profile.tracks.find((t) => t.code === selectedCode) || profile.tracks[0];

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = profile.speechLang;
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    }
  };

  const toggleModule = (key: string) => {
    setCompletedModules((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalTrackMods = activeTrack?.modules.length || 1;
  const doneTrackMods = activeTrack
    ? activeTrack.modules.filter((m) => completedModules[`${activeTrack.code}:${m.title}`]).length
    : 0;

  return (
    <div className="container-wide py-10 space-y-10">
      {/* Summary Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Users className="w-3.5 h-3.5 text-brand-600" /> Eligibility</p>
          <p className="text-xs font-semibold text-slate-900">{profile.eligibility}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-brand-600" /> Schedule</p>
          <p className="text-xs font-semibold text-slate-900">{profile.scheduleSummary}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Age Groups &amp; Delivery</p>
          <p className="text-xs font-semibold text-slate-900">{profile.ageGroups} · {profile.formats}</p>
        </div>
        <div className="card p-4">
          <p className="text-xs text-slate-500 mb-1">Fee Guidance</p>
          <p className="text-xs font-semibold text-slate-900">{profile.feeNote}</p>
        </div>
      </div>

      {/* Official Accreditation & Exam Distinction Notice */}
      {profile.officialExamBody && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold text-amber-950 text-sm flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-700" />
              Academy Coaching vs Official {profile.officialExamBody.examName}
            </h2>
            <span className="text-[11px] font-mono text-amber-800">
              Verified {profile.officialExamBody.lastVerified} · {profile.officialExamBody.organiser}
            </span>
          </div>
          <p className="text-xs text-amber-900 leading-relaxed">{profile.officialExamBody.accreditationNotice}</p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {profile.officialExamBody.levelsCovered.map((lvl) => (
              <span key={lvl} className="px-2.5 py-0.5 rounded-full bg-white border border-amber-200 text-[11px] font-semibold text-amber-900">
                {lvl}
              </span>
            ))}
            <a
              href={profile.officialExamBody.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-amber-950 underline ml-auto"
            >
              Official Exam Portal →
            </a>
          </div>
        </div>
      )}

      {/* Level Selector + Curriculum Modules */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900">Structured Learning Pathways</h2>
            <p className="text-sm text-slate-500">Select a level to inspect modules, grammar, reading, writing, listening &amp; assessment scope.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.tracks.map((t) => (
              <button
                key={t.code}
                type="button"
                onClick={() => setSelectedCode(t.code)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                  activeTrack?.code === t.code
                    ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300'
                }`}
              >
                {t.academyStage} ({t.code})
              </button>
            ))}
          </div>
        </div>

        {activeTrack && (
          <div className="card p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[11px] font-bold">
                  {activeTrack.academyStage} · {activeTrack.duration}
                </span>
                <h3 className="text-xl font-display font-bold text-slate-900 mt-2">{activeTrack.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{activeTrack.targetAudience}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Checklist Progress</p>
                <p className="text-sm font-bold text-brand-700">
                  {doneTrackMods} / {totalTrackMods} modules checked
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">Learning Objectives</h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {activeTrack.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              {activeTrack.modules.map((mod) => {
                const key = `${activeTrack.code}:${mod.title}`;
                const checked = Boolean(completedModules[key]);
                return (
                  <div key={mod.title} className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-slate-900 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-brand-600" />
                        {mod.title}
                      </h4>
                      <button
                        type="button"
                        onClick={() => toggleModule(key)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                          checked
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
                        }`}
                      >
                        {checked ? 'Completed ✓' : 'Mark Practised'}
                      </button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-3 text-xs text-slate-700">
                      <p><strong>Grammar:</strong> {mod.grammar}</p>
                      <p><strong>Vocabulary:</strong> {mod.vocabularyTarget}</p>
                      <p><strong>Reading Exercise:</strong> {mod.readingExercise}</p>
                      <p><strong>Writing Exercise:</strong> {mod.writingExercise}</p>
                      <p className="md:col-span-2"><strong>Listening &amp; Speaking:</strong> {mod.listeningSpeaking}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-xs text-blue-900">
              <strong>Assessment &amp; Completion:</strong> {activeTrack.assessment}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Practice: Vocabulary, Conversation & Quick Quiz */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card p-6 space-y-3">
          <h3 className="font-display font-bold text-slate-900">Audio Vocabulary</h3>
          {profile.vocabulary.map((v) => (
            <div key={v.word} className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-sm text-slate-900">{v.word}</p>
                <p className="text-[11px] font-mono text-slate-500">[{v.pronunciation}]</p>
                <p className="text-xs text-slate-700 mt-1">{v.meaning}</p>
              </div>
              <button
                type="button"
                onClick={() => speak(v.word)}
                aria-label={`Pronounce ${v.word}`}
                className="p-2 rounded-lg bg-white border border-slate-200 text-brand-700 hover:bg-brand-50 shrink-0"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="card p-6 space-y-3">
          <h3 className="font-display font-bold text-slate-900 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-brand-600" /> Dialogue Practice
          </h3>
          {profile.conversation.map((c, i) => (
            <div key={i} className="rounded-xl bg-slate-50 border border-slate-100 p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-700">{c.speaker}</span>
                <button type="button" onClick={() => speak(c.line)} className="text-xs text-brand-600 inline-flex items-center gap-1 hover:underline">
                  <Volume2 className="w-3.5 h-3.5" /> Play
                </button>
              </div>
              <p className="text-sm font-medium text-slate-900 mt-1">{c.line}</p>
              <p className="text-xs text-slate-500 mt-1">{c.translation}</p>
            </div>
          ))}
        </div>

        <div className="card p-6 space-y-3">
          <h3 className="font-display font-bold text-slate-900">Quick Check Assessment</h3>
          {profile.quiz.map((q, qIdx) => {
            const picked = pickedQuiz[qIdx];
            return (
              <div key={qIdx} className="space-y-2">
                <p className="text-xs font-semibold text-slate-800">{q.prompt}</p>
                <div className="space-y-1.5">
                  {q.options.map((opt, oIdx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPickedQuiz((prev) => ({ ...prev, [qIdx]: oIdx }))}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs border transition ${
                        picked === undefined
                          ? 'bg-white border-slate-200 hover:border-brand-300'
                          : oIdx === q.correctIndex
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                          : picked === oIdx
                          ? 'bg-red-50 border-red-400 text-red-800'
                          : 'bg-white border-slate-100 text-slate-500'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Admission CTA */}
      <div className="card p-6 bg-brand-700 text-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-xl">Ready to join {profile.name} classes?</h3>
          <p className="text-sm text-white/80 mt-1">Book a placement &amp; demo session online or at Perumbakkam, Chennai.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/admissions" className="bg-white text-slate-900 px-5 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 hover:bg-slate-50">
            Enquire / Enrol <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/languages" className="border border-white/30 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-white/10">
            All Languages
          </Link>
        </div>
      </div>
    </div>
  );
}
