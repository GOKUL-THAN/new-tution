'use client';

import Link from 'next/link';
import Image from 'next/image';
import Icon3D, { type Icon3DTone } from '@/components/ui/Icon3D';
import {
  ArrowRight, GraduationCap, BookOpen, Globe, CheckCircle2,
  Phone, Users, Trophy, Clock, Atom, Languages, Target, Zap,
  ChevronRight, Star, Quote, MapPin, ExternalLink, Stethoscope,
  FlaskConical, Sparkles, Shield, Award,
} from 'lucide-react';

// Real student stories (shown in homepage strip)
const stories = [
  {
    id: '1', name: 'Priya Rajan', location: 'Perumbakkam, Chennai',
    quote: 'The Biology sessions were exceptional — NCERT line by line. I scored 650+ in NEET UG and got into a government medical college. Best decision of my life.',
    achievement: 'NEET UG 2024 — 652 marks', category: 'NEET', stars: 5,
    initials: 'PR', color: 'bg-emerald-600',
  },
  {
    id: '2', name: 'Arjun Venkatesh', location: 'Sholinganallur, Chennai',
    quote: 'Daily DPPs, weekly tests, error analysis after every test — that cycle genuinely works. Qualified JEE Main and cleared JEE Advanced in my first attempt.',
    achievement: 'JEE Advanced 2024 — IIT admission secured', category: 'JEE', stars: 5,
    initials: 'AV', color: 'bg-blue-600',
  },
  {
    id: '3', name: 'Meenakshi Sundaram', location: 'Medavakkam, Chennai',
    quote: 'I was barely passing CBSE Maths. My teacher identified exactly where I made errors. Three months later I scored 94 in my board exam. My parents were shocked!',
    achievement: 'CBSE Class 10 Mathematics — 94/100', category: 'CBSE', stars: 5,
    initials: 'MS', color: 'bg-violet-600',
  },
];

// Stats
const stats = [
  { value: '2016', label: 'Est. in Chennai' },
  { value: '500+', label: 'Students yearly' },
  { value: '7', label: 'Boards covered' },
  { value: '95%+', label: 'Board pass rate' },
  { value: 'JEE & NEET', label: 'Selections every year' },
  { value: 'EN & தமிழ்', label: 'Bilingual teaching' },
];

// Programmes
const programmes: {
  icon: typeof BookOpen; tone: Icon3DTone; badge: string; title: string;
  desc: string; color: string; gradient: string; borderAccent: string;
  href: string; links: string[]; linkHrefs: string[]; fee: string;
  highlight: string;
}[] = [
  {
    icon: BookOpen, tone: 'teal', badge: 'Classes 6–12', title: 'School Tuition',
    desc: 'Expert tuition for CBSE, ICSE, TN State Board (Samacheer Kalvi), TN Matriculation, IB, and IGCSE. Small batches, board-exam focus, taught in English and Tamil.',
    color: 'bg-teal-700', gradient: 'from-teal-700 to-cyan-800',
    borderAccent: 'from-teal-400 via-emerald-400 to-cyan-400',
    href: '/school-tuition',
    links: ['CBSE', 'ICSE', 'TN Board', 'IB', 'IGCSE'],
    linkHrefs: ['/boards/cbse', '/boards/icse', '/boards/tn-state-board', '/boards/ib', '/boards/igcse'],
    fee: 'From ₹2,000/month',
    highlight: '7 boards · Max 15 per batch',
  },
  {
    icon: Atom, tone: 'blue', badge: 'Engineering Entrance', title: 'JEE Main & Advanced',
    desc: 'Chapter-wise DPPs, weekly tests, full-length mocks with rank prediction. Foundation (Class 11–12) and Dropper batches at Perumbakkam.',
    color: 'bg-blue-700', gradient: 'from-blue-700 to-indigo-800',
    borderAccent: 'from-blue-400 via-indigo-400 to-violet-400',
    href: '/jee',
    links: ['JEE Main', 'JEE Advanced', 'Batches', 'Syllabus'],
    linkHrefs: ['/jee-main', '/jee-advanced', '/batches', '/jee'],
    fee: 'From ₹5,000/month',
    highlight: 'IIT & NIT selections every year',
  },
  {
    icon: Stethoscope, tone: 'emerald', badge: 'Medical Entrance', title: 'NEET UG Preparation',
    desc: 'NCERT-first strategy, 200+ Biology diagram bank, PYQ analysis. Foundation (Class 11–12) and Dropper batches. NEET PG guidance also available.',
    color: 'bg-emerald-700', gradient: 'from-emerald-700 to-teal-800',
    borderAccent: 'from-emerald-400 via-teal-400 to-cyan-400',
    href: '/neet',
    links: ['NEET UG', 'NEET PG', 'Batches', 'Syllabus'],
    linkHrefs: ['/neet', '/neet-pg', '/batches', '/neet'],
    fee: 'From ₹5,000/month',
    highlight: 'MBBS selections every year',
  },
  {
    icon: Languages, tone: 'amber', badge: 'Language Subjects', title: 'Languages',
    desc: 'Tamil, English, Japanese (JLPT N5/N4), German (A1–B1, Goethe/DSD), and French (A1–B1, DELF). CBSE board aligned + international certification pathways.',
    color: 'bg-amber-600', gradient: 'from-amber-600 to-orange-700',
    borderAccent: 'from-amber-400 via-orange-400 to-rose-400',
    href: '/subjects',
    links: ['Tamil', 'Japanese', 'German', 'French'],
    linkHrefs: ['/subjects/tamil', '/subjects/japanese', '/subjects/german', '/subjects/french'],
    fee: 'Contact for pricing',
    highlight: 'JLPT · DELF · Goethe pathways',
  },
];

// 6 boards
const boards = [
  { name: 'CBSE', href: '/boards/cbse', desc: 'National curriculum', tw: 'bg-blue-50 text-blue-800 border-blue-200 hover:border-blue-400' },
  { name: 'ICSE / ISC', href: '/boards/icse', desc: 'CISCE curriculum', tw: 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400' },
  { name: 'TN State Board', href: '/boards/tn-state-board', desc: 'Samacheer Kalvi', tw: 'bg-teal-50 text-teal-800 border-teal-200 hover:border-teal-400' },
  { name: 'TN Matric', href: '/boards/tn-matriculation', desc: 'Tamil Nadu Matric', tw: 'bg-amber-50 text-amber-800 border-amber-200 hover:border-amber-400' },
  { name: 'IB', href: '/boards/ib', desc: 'International Baccalaureate', tw: 'bg-violet-50 text-violet-800 border-violet-200 hover:border-violet-400' },
  { name: 'IGCSE', href: '/boards/igcse', desc: 'Cambridge curriculum', tw: 'bg-sky-50 text-sky-800 border-sky-200 hover:border-sky-400' },
];

// Exam cards
const examCards = [
  { name: 'JEE Main', auth: 'NTA', desc: 'Gateway to NITs, IIITs. 300 marks, 90Q (75 to attempt). PCM.', href: '/jee-main', tw: 'border-blue-200 bg-blue-50/80' },
  { name: 'JEE Advanced', auth: 'IIT (rotational)', desc: 'IIT entrance. Paper 1 & 2. Only top 2.5L JEE Main qualifiers.', href: '/jee-advanced', tw: 'border-violet-200 bg-violet-50/80' },
  { name: 'NEET UG', auth: 'NTA', desc: '720 marks. Biology 90Q, Physics 45Q, Chemistry 45Q. OMR-based.', href: '/neet', tw: 'border-emerald-200 bg-emerald-50/80' },
  { name: 'BITSAT', auth: 'BITS Pilani', desc: '390 marks, 130Q. PCM + English + Logical Reasoning. CBT.', href: '/entrance-exams/bitsat', tw: 'border-orange-200 bg-orange-50/80' },
  { name: 'CUET UG', auth: 'NTA', desc: 'Central university admissions. Domain + General Test. CBT.', href: '/entrance-exams/cuet-ug', tw: 'border-sky-200 bg-sky-50/80' },
  { name: '25+ More Exams', auth: 'Various', desc: 'CLAT, NDA, GATE, SSC, UPSC, IELTS, TOEFL, SAT, IBPS, UGC NET…', href: '/entrance-exams', tw: 'border-slate-200 bg-slate-50/80' },
];

// Why GMA pillars
const pillars = [
  { icon: Target,       n: '01', title: 'Conceptual Clarity First', desc: 'Every chapter taught from first principles — not shortcuts. Deep understanding, not formula memorisation.' },
  { icon: Zap,          n: '02', title: 'Daily Practice Problems', desc: 'DPPs at three difficulty levels after every class. Builds speed and accuracy through consistent practice.' },
  { icon: CheckCircle2, n: '03', title: 'Weekly Chapter Tests', desc: 'Timed tests every week in board/exam format. Builds confidence and reveals weak areas early.' },
  { icon: Trophy,       n: '04', title: 'Error Analysis Sessions', desc: 'Every wrong answer reviewed after each test. Targeted improvement driven by data, not guesswork.' },
  { icon: Users,        n: '05', title: 'Max 15 Per Batch', desc: 'Never more than 15 students per batch. Every student gets individual attention and 1:1 doubt sessions.' },
];

export default function HomePageClient() {
  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20"
        style={{ background: 'linear-gradient(135deg, #030b1f 0%, #0a2550 35%, #0d5c9e 70%, #0a3d7a 100%)' }}>
        {/* Grid pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)', backgroundSize: '48px 48px' }} />
        {/* Glow blobs */}
        <div className="pointer-events-none absolute -right-32 top-0 h-[600px] w-[600px] rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(13,92,158,0.4) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(219,163,49,0.15) 0%, transparent 70%)' }} />

        <div className="container-wide relative z-10">
          <div className="grid lg:grid-cols-[1fr_420px] gap-10 xl:gap-16 items-center">

            {/* Left */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs font-semibold text-cyan-200 mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                Perumbakkam, Chennai — Est. 2016
              </div>

              <h1 className="font-display font-black leading-[1.04] tracking-tight mb-5 text-white">
                <span className="block text-5xl sm:text-6xl lg:text-7xl">Build Skills.</span>
                <span className="block text-5xl sm:text-6xl lg:text-7xl"
                  style={{ background: 'linear-gradient(90deg, #fbbf24, #f59e0b, #d97706)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Own the Future.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-blue-100/80 max-w-xl mb-8 leading-relaxed">
                Expert tuition for Classes 6–12 (CBSE · ICSE · TN Board · IB · IGCSE) and dedicated
                JEE & NEET preparation — taught in English and Tamil from our Perumbakkam centre.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
                <Link href="/admissions"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-black text-sm text-slate-900 shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                  style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
                  Enrol Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-white border-2 border-white/25 hover:bg-white/10 transition">
                  Free Counselling
                </Link>
                <a href="tel:+919597437333"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-white/80 border border-white/20 hover:bg-white/10 transition">
                  <Phone className="w-4 h-4" /> +91 95974 37333
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {['JEE Main & Advanced','NEET UG','CBSE · IB · IGCSE','500+ Students / year'].map((b) => (
                  <span key={b} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white/80 backdrop-blur-sm">
                    <Shield className="w-3 h-3 text-amber-400" /> {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — 4 programme mini-cards */}
            <div className="grid grid-cols-2 gap-3">
              {programmes.map((p) => (
                <Link key={p.title} href={p.href}
                  className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/8 p-5 hover:bg-white/14 hover:border-white/25 transition backdrop-blur-sm">
                  <div className={`w-10 h-10 rounded-xl ${p.color} flex items-center justify-center mb-3 shadow-lg shadow-black/30 group-hover:scale-110 transition`}>
                    <p.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-cyan-300 mb-1">{p.badge}</p>
                  <h3 className="font-display font-bold text-white text-sm leading-tight mb-1 group-hover:text-amber-200 transition">{p.title}</h3>
                  <p className="text-[11px] text-white/50 font-semibold">{p.fee}</p>
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${p.borderAccent} opacity-0 group-hover:opacity-100 transition`} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS STRIP ════════════════════════════════════════════════ */}
      <section className="bg-white border-b border-slate-100">
        <div className="container-wide">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-slate-100">
            {stats.map((s, i) => (
              <div key={i} className="text-center px-4 py-4 group hover:bg-slate-50 transition">
                <p className="font-display font-black text-brand-700 text-xl sm:text-2xl group-hover:scale-105 transition-transform">{s.value}</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROGRAMMES ═════════════════════════════════════════════════ */}
      <section className="section-padding" style={{ background: 'linear-gradient(180deg, #f8faff 0%, #ffffff 50%, #f8faff 100%)' }} id="programmes">
        <div className="container-wide">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider mb-4"
              style={{ background: 'rgba(13,92,158,0.06)', borderColor: 'rgba(13,92,158,0.2)', color: 'rgb(var(--gma-brand-700))' }}>
              <Sparkles className="w-3.5 h-3.5" /> What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-900 mb-3">
              Every Programme You Need,
              <br className="hidden sm:block" />
              <span className="gradient-text"> Under One Roof</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">From school tuition to JEE Advanced and NEET UG — taught by subject specialists in small batches at Perumbakkam, Chennai.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {programmes.map((prog) => (
              <div key={prog.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                {/* Top colour accent bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${prog.borderAccent}`} />
                {/* Coloured header */}
                <div className={`bg-gradient-to-r ${prog.gradient} px-6 py-5 flex items-start justify-between`}>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest mb-2">{prog.badge}</span>
                    <h3 className="font-display font-black text-white text-2xl">{prog.title}</h3>
                    <p className="text-white/60 text-xs font-semibold mt-1">{prog.highlight}</p>
                  </div>
                  <div className={`w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition`}>
                    <prog.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                {/* Body */}
                <div className="px-6 py-5">
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">{prog.desc}</p>
                  {/* Quick links */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {prog.links.map((l, li) => (
                      <Link key={l} href={prog.linkHrefs[li]}
                        className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-brand-100 hover:text-brand-700 transition">
                        {l}
                      </Link>
                    ))}
                  </div>
                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-sm font-black text-brand-700">{prog.fee}</span>
                    <Link href={prog.href} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700 group-hover:gap-2.5 transition-all">
                      Full Details <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ BOARDS ═════════════════════════════════════════════════════ */}
      <section className="bg-white border-y border-slate-100 py-12">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-600">Education Boards</span>
              <h2 className="text-2xl font-display font-black text-slate-900 mt-1">All 6 Major Boards Covered</h2>
              <p className="text-sm text-slate-500 mt-1">English and Tamil medium · Classes 6–12 · Online and offline</p>
            </div>
            <Link href="/school-tuition" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 shrink-0">
              View all board details <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {boards.map((b) => (
              <Link key={b.name} href={b.href}
                className={`rounded-2xl border p-4 text-center transition hover:shadow-md hover:-translate-y-0.5 group ${b.tw}`}>
                <p className="font-display font-black text-base group-hover:scale-105 transition-transform">{b.name}</p>
                <p className="text-xs mt-1 opacity-70 leading-tight">{b.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ REAL STUDENT STORIES ═══════════════════════════════════════ */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, #030b1f 0%, #0a2550 50%, #0d3a6b 100%)' }} id="stories">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Star className="w-3.5 h-3.5 fill-current" /> Real Student Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-3">
              What Students <span style={{ background: 'linear-gradient(90deg, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Are Saying</span>
            </h2>
            <p className="text-blue-100/60 max-w-xl mx-auto">Verified experiences from students who prepared at Global Minds Academy, Perumbakkam.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {stories.map((s) => (
              <article key={s.id}
                className="relative flex flex-col rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition group">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-amber-400/40 mb-4 fill-current" />
                {/* Stars */}
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: s.stars }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-blue-100/80 text-sm leading-relaxed flex-1 mb-5">&quot;{s.quote}&quot;</p>
                {/* Achievement badge */}
                <div className="mb-4 flex items-center gap-2 rounded-xl bg-white/8 border border-white/10 px-3 py-2">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <p className="text-xs font-bold text-amber-200">{s.achievement}</p>
                </div>
                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className={`w-10 h-10 rounded-full ${s.color} flex items-center justify-center text-white text-xs font-black shrink-0 shadow-lg`}>
                    {s.initials}
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">{s.name}</p>
                    <p className="text-xs text-blue-200/50">{s.location} · {s.category}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link href="/results"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition">
              View All Student Stories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ EXAM PREP ══════════════════════════════════════════════════ */}
      <section className="section-padding bg-slate-50" id="exams">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
                <FlaskConical className="w-3.5 h-3.5" /> Crack Exams
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-2">
                Entrance Exam <span className="gradient-text">Preparation</span>
              </h2>
              <p className="text-slate-500 max-w-xl">Expert coaching for every major national entrance exam — with verified patterns, full-length mocks, and GMA batch support.</p>
            </div>
            <Link href="/entrance-exams"
              className="inline-flex items-center gap-2 border-2 border-slate-300 bg-white text-slate-700 px-5 py-2.5 rounded-xl font-semibold text-sm hover:border-brand-400 hover:text-brand-700 shrink-0 transition">
              All 25+ Exams <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {examCards.map((ex) => (
              <Link key={ex.name} href={ex.href}
                className={`group relative overflow-hidden rounded-2xl border p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all ${ex.tw}`}>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-lg group-hover:text-brand-700 transition">{ex.name}</h3>
                    <p className="text-xs text-slate-500 font-medium">Conducted by: {ex.auth}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-500 shrink-0 mt-0.5 transition" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{ex.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600 group-hover:gap-2 transition-all">
                  Start Preparing <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHY GMA ════════════════════════════════════════════════════ */}
      <section className="section-padding bg-white" id="why-gma">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4">
                <Award className="w-3.5 h-3.5" /> Why Choose GMA
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-4">
                Our 5-Step Teaching<br /><span className="gradient-text">Methodology</span>
              </h2>
              <p className="text-slate-500 mb-8 leading-relaxed">Every GMA student follows this structured cycle — repeated for each chapter throughout the year.</p>

              {/* Quick facts */}
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {[
                  { icon: GraduationCap, tone: 'teal' as Icon3DTone, label: 'Expert Teachers', val: '8–12 yrs avg exp' },
                  { icon: Users,         tone: 'blue' as Icon3DTone, label: 'Small Batches',   val: 'Max 15 students' },
                  { icon: Clock,         tone: 'amber' as Icon3DTone, label: 'Flexible Timing', val: 'Morning / Evening / Weekend' },
                  { icon: Globe,         tone: 'emerald' as Icon3DTone, label: 'Bilingual',   val: 'English & Tamil' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 bg-slate-50 rounded-xl p-3.5 border border-slate-100 hover:border-brand-200 transition">
                    <Icon3D icon={item.icon} tone={item.tone} size="sm" imageSrc="/icons3d/users.svg" />
                    <div>
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="font-bold text-slate-900 text-sm">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/about" className="inline-flex items-center gap-2 btn-primary">
                  About the Academy <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/teachers" className="inline-flex items-center gap-2 btn-secondary">
                  Meet Our Teachers
                </Link>
              </div>
            </div>

            {/* Right — methodology steps */}
            <div className="space-y-3">
              {pillars.map((p, i) => (
                <div key={p.title}
                  className="flex items-start gap-4 bg-white rounded-2xl border border-slate-100 p-5 shadow-xs hover:shadow-md hover:border-brand-200 hover:-translate-y-0.5 transition group">
                  <div className="relative w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-md"
                    style={{ background: 'linear-gradient(135deg, #0a2550, #0d5c9e)' }}>
                    <span className="text-white font-black text-sm">{p.n}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-slate-900 mb-1 text-sm">{p.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{p.desc}</p>
                  </div>
                  <p.icon className="w-5 h-5 text-slate-200 group-hover:text-brand-300 shrink-0 transition" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ LOCATION + CONTACT STRIP ═══════════════════════════════════ */}
      <section className="section-padding bg-slate-50 border-t border-slate-100">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            {/* Location card */}
            <div className="lg:col-span-2">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-3 block">Our Centre</span>
              <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                {/* Map placeholder */}
                <div className="relative h-40 flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #e0f2fe, #ccfbf1, #dbeafe)' }}>
                  <div className="absolute inset-0 opacity-15"
                    style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 20px,rgba(0,0,0,.05) 20px,rgba(0,0,0,.05) 21px),repeating-linear-gradient(90deg,transparent,transparent 20px,rgba(0,0,0,.05) 20px,rgba(0,0,0,.05) 21px)' }} />
                  <div className="relative flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-brand-700 flex items-center justify-center shadow-xl mb-1">
                      <MapPin className="w-6 h-6 text-white fill-white/30" />
                    </div>
                    <div className="w-4 h-2 bg-brand-700/25 rounded-full blur-sm" />
                  </div>
                </div>
                <div className="p-5 text-center">
                  <p className="font-display font-black text-slate-900 text-base">Perumbakkam, Chennai</p>
                  <p className="text-xs text-slate-500 mt-1 mb-4">Near Bus Terminus · Chennai – 600 100</p>
                  <div className="flex gap-2">
                    <a href="https://maps.google.com/?q=Global+Minds+Academy,+Perumbakkam+Main+Road,+Perumbakkam,+Chennai+600100"
                      target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 bg-brand-700 text-white text-xs font-bold px-3 py-2.5 rounded-xl hover:bg-brand-800 transition">
                      <ExternalLink className="w-3.5 h-3.5" /> Open in Maps
                    </a>
                    <a href="tel:+919597437333"
                      className="flex-1 flex items-center justify-center gap-1.5 border border-slate-200 text-slate-700 text-xs font-bold px-3 py-2.5 rounded-xl hover:bg-slate-50 transition">
                      <Phone className="w-3.5 h-3.5" /> Call Us
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact + CTA */}
            <div className="lg:col-span-3 rounded-3xl p-7 sm:p-10 text-white"
              style={{ background: 'linear-gradient(135deg, #030b1f 0%, #0a2550 50%, #0d5c9e 100%)' }}>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-3 block">Ready to Start?</span>
              <h3 className="font-display font-black text-2xl sm:text-3xl mb-3">
                Book a Free Demo Class Today
              </h3>
              <p className="text-blue-100/70 mb-6 leading-relaxed">
                Call us or fill the enquiry form — we respond within 2 hours on working days (Mon–Sat, 8 AM–8 PM).
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                <a href="tel:+919597437333"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 shadow-lg hover:-translate-y-0.5 transition"
                  style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
                  <Phone className="w-4 h-4" /> +91 95974 37333
                </a>
                <Link href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white border-2 border-white/25 hover:bg-white/10 transition">
                  Send Enquiry <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/admissions"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white/80 border border-white/15 hover:bg-white/8 transition">
                  Admissions Info
                </Link>
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-blue-200/60">
                <span>✓ Free demo class</span>
                <span>✓ No commitment required</span>
                <span>✓ Bilingual (English & Tamil)</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
