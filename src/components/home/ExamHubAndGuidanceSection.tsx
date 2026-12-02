'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Building2,
  ChevronDown,
  Compass,
  FileCheck2,
  HelpCircle,
  Sparkles,
  Target,
} from 'lucide-react';

const examQuickCards = [
  {
    name: 'JEE Main',
    pattern: '75 compulsory Q · 300 Marks · 3 Hrs',
    desc: 'Physics, Chemistry & Maths (20 MCQ + 5 compulsory Numerical per subject).',
    href: '/jee-main',
  },
  {
    name: 'JEE Advanced',
    pattern: 'Paper 1 & Paper 2 · IIT Entrance',
    desc: 'Multi-concept problem solving across single/multiple-correct & numerical patterns.',
    href: '/jee-advanced',
  },
  {
    name: 'NEET UG',
    pattern: '180 compulsory Q · 720 Marks · 3 Hrs',
    desc: 'NCERT-first Biology (90 Q), Physics (45 Q) & Chemistry (45 Q) OMR preparation.',
    href: '/neet',
  },
  {
    name: 'CUET UG & University',
    pattern: 'Languages · Domain · General Test',
    desc: 'Structured preparation for central & leading university admissions.',
    href: '/entrance-exams/cuet-ug',
  },
  {
    name: 'Olympiads (IMO/NSO/IEO)',
    pattern: 'School & HBCSE Pathways',
    desc: 'Reasoning, problem solving, and competition mock drills for Classes 6–12.',
    href: '/olympiads',
  },
  {
    name: 'BITSAT / NDA / CLAT',
    pattern: 'Engineering, Defence & Law',
    desc: 'Explore 25+ national & international exams in our verified directory.',
    href: '/entrance-exams',
  },
];

const guidanceTools = [
  {
    icon: Target,
    title: 'Practice Hub',
    desc: 'Topic drills, speed tests, and Error Notebook tracking.',
    href: '/practice',
  },
  {
    icon: FileCheck2,
    title: 'Answer Keys & Solutions',
    desc: 'Review exam solution breakdowns and test analysis.',
    href: '/answer-keys',
  },
  {
    icon: Building2,
    title: 'College Guide',
    desc: 'Compare IITs, NITs, IIITs, AIIMS, and Tamil Nadu colleges.',
    href: '/college-guide',
  },
  {
    icon: Compass,
    title: 'Career Paths',
    desc: 'Interactive career aptitude quiz and stream guidance.',
    href: '/career-paths',
  },
];

const faqs = [
  {
    q: 'Which boards and classes are supported at Global Minds Academy?',
    a: 'Structured group batches run actively for Classes 6–12 across CBSE, ICSE/ISC, and Tamil Nadu Samacheer Kalvi, alongside bespoke online coaching for IB MYP/DP and Cambridge IGCSE / AS & A Level. Classes 1–5 support is available on confirmation.',
  },
  {
    q: 'Do JEE Main and NEET UG mock tests follow the latest NTA exam rules?',
    a: 'Yes. NEET UG mocks follow the 180 compulsory question / 180-minute (3-hour) pattern with +4/-1 marking and no optional Section B, and JEE Main Paper 1 mocks follow the 75 compulsory question (20 MCQ + 5 compulsory Numerical per subject) pattern.',
  },
  {
    q: 'Are Japanese (JLPT), German (Goethe), and French (DELF) classes accredited?',
    a: 'Global Minds Academy delivers structured language tuition and exam-preparation mocks across Beginner, Intermediate, and Advanced stages. Official JLPT, Goethe-Zertifikat, and DELF/DALF examinations and certificates are conducted exclusively by their respective official examining bodies.',
  },
  {
    q: 'How can parents monitor attendance, assignments, and test scores?',
    a: 'Every enrolled parent receives a linked Parent Portal login displaying live attendance records, homework submission status, CBT mock results, fee invoices, and direct messaging with faculty.',
  },
];

export default function ExamHubAndGuidanceSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="section-padding bg-gradient-to-b from-slate-50 via-white to-slate-50" id="exam-guidance">
      <div className="container-wide space-y-16">
        {/* Competitive Exams Grid */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700 mb-2 flex items-center gap-1.5">
                <Award className="h-4 w-4 text-accent-500" />
                Competitive Examinations
              </p>
              <h2 className="section-title">
                Crack Entrance Exams with <span className="gradient-text">Verified Patterns</span>
              </h2>
              <p className="section-subtitle mt-2">
                Syllabi, marking schemes, mock tests, and preparation roadmaps aligned to official bulletins.
              </p>
            </div>
            <Link href="/entrance-exams" className="btn-secondary text-xs px-4 py-2.5 shrink-0">
              All 25+ Exams <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {examQuickCards.map((ex) => (
              <Link
                key={ex.name}
                href={ex.href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-brand-300 hover:shadow-md transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display font-bold text-slate-900 group-hover:text-brand-700">{ex.name}</h3>
                    <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
                  </div>
                  <p className="text-[11px] font-semibold text-brand-700 bg-teal-50 border border-teal-100 rounded-lg px-2.5 py-1 inline-block mb-2">
                    {ex.pattern}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{ex.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                  Open Roadmap <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Tools Strip */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guidanceTools.map((t) => (
            <Link
              key={t.title}
              href={t.href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-brand-300 hover:shadow-md transition"
            >
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <t.icon className="h-5 w-5" />
              </span>
              <h3 className="font-display font-bold text-slate-900 group-hover:text-brand-700 text-sm mb-1">
                {t.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.desc}</p>
            </Link>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700 mb-2">
            <HelpCircle className="h-4 w-4" /> Frequently Asked Questions
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900 mb-6">
            Quick Answers for Students &amp; Parents
          </h3>
          <div className="divide-y divide-slate-100">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-slate-900 hover:text-brand-700"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 pr-6">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
