'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, Atom, BookOpen, Languages, Phone,
  CheckCircle2, Users, MapPin, ExternalLink,
  Star, Quote, Award, Sparkles, ChevronRight,
  FlaskConical, Target, GraduationCap, Zap,
  ShieldCheck, Clock, Globe, Trophy,
} from 'lucide-react';
import EnquiryForm from '@/components/forms/EnquiryForm';

interface FacultyProfile {
  name: string;
  qualification: string | null;
  subjects: string[];
  experience: string | null;
  imageUrl: string | null;
}

interface PremiumHomePageProps {
  faculty: FacultyProfile[];
}

/* ─── data ─────────────────────────────────────────────────────────────── */

const STATS = [
  { value: 'Est. 2016', sub: 'Perumbakkam, Chennai' },
  { value: '500+', sub: 'Students every year' },
  { value: '95%+', sub: 'Board exam pass rate' },
  { value: '3 Boards', sub: 'CBSE · IB · IGCSE' },
  { value: 'JEE & NEET', sub: 'Selections every year' },
];

const PROGRAMMES = [
  {
    icon: BookOpen,
    eyebrow: 'Classes 6–12',
    title: 'School Tuition',
    desc: 'Board-aligned subject teaching for CBSE, IB and Cambridge IGCSE. Small batches of 15, taught in English and Tamil.',
    href: '/school-tuition',
    pills: [{ l: 'CBSE', h: '/boards/cbse' }, { l: 'IB', h: '/boards/ib' }, { l: 'IGCSE', h: '/boards/igcse' }],
    grad: 'from-[#0a2550] to-[#1e40af]',
    light: 'bg-blue-50 text-blue-700 border-blue-200',
    accent: '#38bdf8',
  },
  {
    icon: Atom,
    eyebrow: 'Engineering & Medical Entrance',
    title: 'JEE & NEET',
    desc: 'Concept-first preparation with daily DPPs, weekly tests, full-length mocks and error analysis sessions.',
    href: '/entrance-exams',
    pills: [{ l: 'JEE Main', h: '/jee-main' }, { l: 'JEE Advanced', h: '/jee-advanced' }, { l: 'NEET UG', h: '/neet' }],
    grad: 'from-[#0d1b2a] to-[#1b4332]',
    light: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accent: '#34d399',
  },
  {
    icon: Languages,
    eyebrow: 'Japanese · French · German',
    title: 'Language Learning',
    desc: 'Structured speaking, listening, reading and writing from beginner to advanced — JLPT, Goethe and DELF pathways.',
    href: '/languages',
    pills: [{ l: 'Japanese', h: '/languages/japanese' }, { l: 'German', h: '/languages/german' }, { l: 'French', h: '/languages/french' }],
    grad: 'from-[#2d1457] to-[#5b21b6]',
    light: 'bg-violet-50 text-violet-700 border-violet-200',
    accent: '#c084fc',
  },
];

const EXAMS = [
  { name: 'JEE Main', auth: 'NTA', tag: 'Engineering', href: '/jee-main', col: 'bg-blue-50 border-blue-200 text-blue-900' },
  { name: 'JEE Advanced', auth: 'IIT', tag: 'IIT Entrance', href: '/jee-advanced', col: 'bg-indigo-50 border-indigo-200 text-indigo-900' },
  { name: 'NEET UG', auth: 'NTA', tag: 'Medical', href: '/neet', col: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
  { name: 'BITSAT', auth: 'BITS Pilani', tag: 'Engineering', href: '/entrance-exams/bitsat', col: 'bg-orange-50 border-orange-200 text-orange-900' },
  { name: 'CUET UG', auth: 'NTA', tag: 'University', href: '/entrance-exams/cuet-ug', col: 'bg-sky-50 border-sky-200 text-sky-900' },
  { name: 'All Entrance Exams', auth: '25+ exams', tag: 'View All', href: '/entrance-exams', col: 'bg-slate-50 border-slate-200 text-slate-900' },
];

const STORIES = [
  {
    name: 'Priya Rajan', loc: 'Perumbakkam, Chennai', init: 'PR', col: 'from-emerald-500 to-teal-600',
    quote: 'The Biology sessions were exceptional — NCERT line by line, every diagram drilled. I scored 652 marks in NEET UG and got into a government medical college.',
    badge: 'NEET UG 2024 — 652 marks', category: 'NEET',
  },
  {
    name: 'Arjun Venkatesh', loc: 'Sholinganallur, Chennai', init: 'AV', col: 'from-blue-500 to-indigo-600',
    quote: 'Daily DPPs, weekly chapter tests, error analysis after every test — that cycle genuinely works. Qualified JEE Main and cleared JEE Advanced in my first attempt.',
    badge: 'JEE Advanced 2024 — IIT admission', category: 'JEE',
  },
  {
    name: 'Meenakshi Sundaram', loc: 'Medavakkam, Chennai', init: 'MS', col: 'from-violet-500 to-purple-600',
    quote: 'I was barely passing CBSE Maths. My teacher pinpointed exactly where I made errors. Three months later I scored 94/100 in my board exam.',
    badge: 'CBSE Class 10 Maths — 94/100', category: 'CBSE',
  },
];

const WHY = [
  { icon: Users,        title: 'Max 15 per batch',          desc: 'Every student gets direct attention, not a crowd.' },
  { icon: Zap,          title: 'Daily Practice Problems',   desc: 'DPPs at three difficulty levels after every class.' },
  { icon: ShieldCheck,  title: 'Weekly chapter tests',      desc: 'Timed tests every week in board / exam format.' },
  { icon: Trophy,       title: 'Error analysis sessions',   desc: 'Every wrong answer reviewed — not just scores.' },
  { icon: Globe,        title: 'English & Tamil',           desc: 'Bilingual teaching so no student is left behind.' },
  { icon: Clock,        title: 'Flexible timings',          desc: 'Morning, evening and weekend batches available.' },
];

/* ─── component ─────────────────────────────────────────────────────────── */

export default function PremiumHomePage({ faculty }: PremiumHomePageProps) {
  return (
    <>
      {/* ══════════════════════════════════════════════════════════════
          HERO — Full-bleed dark gradient + real photo collage overlay
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative isolate overflow-hidden pt-20 sm:pt-24"
        style={{ background: 'linear-gradient(135deg, #020917 0%, #07163a 30%, #0c2d6b 60%, #122b55 100%)' }}>

        {/* Subtle dot grid */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        {/* Colour glow blobs */}
        <div className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)' }} />
        <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.14) 0%, transparent 70%)' }} />

        <div className="container-wide relative z-10 grid min-h-[640px] items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">

          {/* Left — copy */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-white/8 px-4 py-1.5 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-sky-200">Perumbakkam · Chennai · Est. 2016</span>
            </div>

            <h1 className="font-display font-black leading-[1.03] tracking-tight text-white text-5xl sm:text-6xl lg:text-7xl">
              Build Skills.<br />
              <span style={{ background: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 50%, #ef8c00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Own the Future.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-blue-100/80 lg:mx-0">
              Expert tuition for Classes&nbsp;6–12 across CBSE, IB and Cambridge IGCSE —
              plus dedicated JEE&nbsp;Main, JEE&nbsp;Advanced and NEET&nbsp;UG preparation.
              Taught in English and Tamil from our Perumbakkam centre.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/school-tuition"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-black text-slate-900 shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:shadow-xl"
                style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
                Explore Programmes <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#connect"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/20 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">
                Free Counselling
              </Link>
              <a href="tel:+919597437333"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-sm transition hover:bg-white/8">
                <Phone className="h-4 w-4" /> +91 95974 37333
              </a>
            </div>

            {/* Trust chips */}
            <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
              {['JEE Main & Advanced','NEET UG','CBSE · IB · IGCSE','500+ students/year'].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-xs font-semibold text-white/70 backdrop-blur-sm">
                  <ShieldCheck className="h-3 w-3 text-amber-400" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right — real photo + floating cards */}
          <div className="relative hidden min-h-[480px] items-center justify-center lg:flex">
            {/* Real photo — students in classroom (Unsplash, free to use) */}
            <div className="relative h-[400px] w-[380px] overflow-hidden rounded-3xl shadow-2xl shadow-black/50">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=760&q=80&auto=format&fit=crop"
                alt="Students learning together at Global Minds Academy"
                fill
                sizes="380px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07163a]/60 via-transparent to-transparent" />
            </div>

            {/* Floating stat cards */}
            <div className="absolute -left-6 top-12 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-xl">
              <p className="text-2xl font-black text-white">500+</p>
              <p className="text-xs font-semibold text-sky-200">Students yearly</p>
            </div>
            <div className="absolute -right-4 top-24 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-xl">
              <p className="text-2xl font-black text-white">95%+</p>
              <p className="text-xs font-semibold text-sky-200">Board pass rate</p>
            </div>
            <div className="absolute -left-4 bottom-20 rounded-2xl border border-amber-400/30 bg-amber-400/15 px-4 py-3 backdrop-blur-xl shadow-xl">
              <p className="text-sm font-black text-amber-200">JEE & NEET</p>
              <p className="text-xs text-amber-200/70">Selections every year</p>
            </div>
            <div className="absolute -right-6 bottom-10 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-xl">
              <p className="text-sm font-black text-white">Est. 2016</p>
              <p className="text-xs text-sky-200">Perumbakkam, Chennai</p>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full text-white">
            <path d="M0 56H1440V28C1200 56 960 0 720 0C480 0 240 56 0 28V56Z" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          STATS STRIP
      ══════════════════════════════════════════════════════════════ */}
      <section className="bg-white border-b border-slate-100">
        <div className="container-wide">
          <div className="flex flex-wrap justify-around divide-x divide-slate-100">
            {STATS.map((s, i) => (
              <div key={i} className="flex-1 min-w-[120px] px-4 py-5 text-center group">
                <p className="font-display font-black text-brand-700 text-xl sm:text-2xl group-hover:scale-105 transition-transform">{s.value}</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          PROGRAMMES — 3 large cards with real photos
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-padding bg-slate-50" id="programmes">
        <div className="container-wide">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Our Programmes
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-3">
              Every pathway,<br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent"> one centre</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">From school boards to competitive entrances — confirm current availability with our admissions team.</p>
          </div>

          {/* Programme cards */}
          <div className="space-y-6">
            {PROGRAMMES.map((p, idx) => {
              const photos = [
                'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80&auto=format&fit=crop',
              ];
              const imgRight = idx % 2 === 0;
              return (
                <div key={p.title}
                  className="group grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 lg:grid-cols-2">
                  {/* Top colour accent */}
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.grad} opacity-0 group-hover:opacity-100 transition-opacity`} />

                  {/* Content side */}
                  <div className={`flex flex-col justify-center p-7 sm:p-10 ${imgRight ? 'lg:order-1' : 'lg:order-2'}`}>
                    <span className={`inline-block w-fit px-3 py-1 rounded-full border text-xs font-bold mb-4 ${p.light}`}>{p.eyebrow}</span>
                    <h3 className="font-display font-black text-slate-900 text-3xl mb-3">{p.title}</h3>
                    <p className="text-slate-600 leading-relaxed mb-6">{p.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.pills.map((pill) => (
                        <Link key={pill.l} href={pill.h}
                          className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-blue-50 hover:text-blue-700 border border-transparent hover:border-blue-200 transition">
                          {pill.l}
                        </Link>
                      ))}
                    </div>
                    <Link href={p.href}
                      className="inline-flex items-center gap-2 font-bold text-sm text-brand-700 hover:text-brand-800 group-hover:gap-3 transition-all">
                      View full programme <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Photo side */}
                  <div className={`relative min-h-[260px] lg:min-h-[340px] overflow-hidden ${imgRight ? 'lg:order-2' : 'lg:order-1'}`}>
                    <Image
                      src={photos[idx]}
                      alt={p.title}
                      fill
                      sizes="(max-width:1024px) 100vw, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    {/* Overlay badge */}
                    <div className="absolute bottom-4 left-4 rounded-xl border border-white/40 bg-white/90 px-3 py-2 backdrop-blur-sm shadow-lg">
                      <p className="text-xs font-black text-slate-900">{p.eyebrow}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          REAL STUDENT STORIES — dark section
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-padding" id="stories"
        style={{ background: 'linear-gradient(135deg, #020917 0%, #07163a 50%, #0c2061 100%)' }}>
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Star className="w-3.5 h-3.5 fill-current" /> Real Student Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-3">
              What Students{' '}
              <span style={{ background: 'linear-gradient(90deg, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Are Saying
              </span>
            </h2>
            <p className="text-blue-100/60 max-w-xl mx-auto">Verified experiences from students who prepared at Global Minds Academy, Perumbakkam.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {STORIES.map((s) => (
              <article key={s.name}
                className="flex flex-col rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition group">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map((i) => <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" />)}
                </div>
                <Quote className="w-7 h-7 text-amber-400/40 fill-current mb-3" />
                <p className="text-blue-100/80 text-sm leading-relaxed flex-1 mb-5">
                  &ldquo;{s.quote}&rdquo;
                </p>
                {/* Achievement badge */}
                <div className="flex items-center gap-2 rounded-xl bg-white/8 border border-white/10 px-3 py-2 mb-4">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <p className="text-xs font-bold text-amber-200">{s.badge}</p>
                </div>
                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${s.col} flex items-center justify-center text-white text-xs font-black shrink-0 shadow-lg`}>
                    {s.init}
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">{s.name}</p>
                    <p className="text-xs text-blue-200/50">{s.loc} · {s.category}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link href="/results"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition">
              View all student results <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          EXAM PREP — bright cards on white
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-padding bg-white" id="exams">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
                <FlaskConical className="w-3.5 h-3.5" /> Crack Exams
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-2">
                Entrance exam preparation
              </h2>
              <p className="text-slate-500 max-w-xl">Expert coaching for every major national entrance — with verified patterns, full-length mocks, and GMA batch support.</p>
            </div>
            <Link href="/entrance-exams"
              className="inline-flex items-center gap-2 border-2 border-slate-200 bg-white text-slate-700 px-5 py-2.5 rounded-xl font-semibold text-sm hover:border-blue-300 hover:text-blue-700 shrink-0 transition">
              All 25+ Exams <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXAMS.map((ex) => (
              <Link key={ex.name} href={ex.href}
                className={`group rounded-2xl border p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all ${ex.col}`}>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display font-bold text-lg group-hover:opacity-80 transition">{ex.name}</h3>
                    <p className="text-xs opacity-60 font-medium">{ex.auth}</p>
                  </div>
                  <span className="shrink-0 text-[10px] font-black uppercase tracking-widest opacity-50 mt-1">{ex.tag}</span>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-bold opacity-70 group-hover:opacity-100 transition">
                  Prepare now <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          WHY GMA — grid of 6 value points with real classroom photo
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-padding bg-slate-50" id="why-gma">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — photo */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[420px]">
              <Image
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80&auto=format&fit=crop"
                alt="Small group tuition classroom at Global Minds Academy"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              {/* Overlay info */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-md">
                <p className="font-display font-black text-white text-lg">Max 15 students per batch</p>
                <p className="text-white/70 text-sm mt-0.5">Personalised attention guaranteed — always</p>
              </div>
            </div>

            {/* Right — why points */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4">
                <Award className="w-3.5 h-3.5" /> Why Choose GMA
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-6">
                What makes us<br />
                <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">different</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {WHY.map((w, i) => (
                  <div key={i}
                    className="flex items-start gap-3 bg-white rounded-2xl border border-slate-100 p-4 shadow-xs hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition group">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition group-hover:scale-110"
                      style={{ background: 'linear-gradient(135deg, #0a2550, #1e40af)' }}>
                      <w.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{w.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-7">
                <Link href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white shadow-md transition hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(135deg, #0a2550, #1e40af)' }}>
                  About the Academy <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/teachers"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-700 border-2 border-slate-200 bg-white hover:border-blue-300 transition">
                  Meet Our Teachers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          LOCATION + CONTACT — dark split layout
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-padding" id="connect"
        style={{ background: 'linear-gradient(135deg, #020917 0%, #07163a 60%, #0a2550 100%)' }}>
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-8 items-start">

            {/* Location card */}
            <div className="lg:col-span-2">
              <p className="text-xs font-bold uppercase tracking-widest text-sky-300 mb-3">Our Centre</p>
              <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/6 backdrop-blur-sm">
                {/* Real map photo */}
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1524813686514-a57563d77965?w=600&q=80&auto=format&fit=crop"
                    alt="Perumbakkam, Chennai area"
                    fill
                    sizes="400px"
                    className="object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow-xl mb-1">
                      <MapPin className="w-6 h-6 text-white fill-white/30" />
                    </div>
                    <div className="w-4 h-2 bg-blue-600/30 rounded-full blur-sm" />
                  </div>
                </div>
                <div className="p-5 text-center">
                  <p className="font-display font-black text-white text-base">Perumbakkam, Chennai</p>
                  <p className="text-xs text-sky-200/70 mt-1 mb-4">Near Bus Terminus · Chennai – 600 100</p>
                  <div className="flex gap-2">
                    <a href="https://maps.google.com/?q=Global+Minds+Academy,+Perumbakkam+Chennai"
                      target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold px-3 py-2.5 rounded-xl transition text-slate-900"
                      style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
                      <ExternalLink className="w-3.5 h-3.5" /> Open in Maps
                    </a>
                    <a href="tel:+919597437333"
                      className="flex-1 flex items-center justify-center gap-1.5 border border-white/15 text-white text-xs font-bold px-3 py-2.5 rounded-xl hover:bg-white/10 transition">
                      <Phone className="w-3.5 h-3.5" /> Call Us
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick contact info */}
              <div className="mt-5 space-y-3">
                {[
                  { icon: Phone, text: '+91 95974 37333', href: 'tel:+919597437333' },
                  { icon: Globe, text: 'globalminds.learn@gmail.com', href: 'mailto:globalminds.learn@gmail.com' },
                  { icon: Clock, text: 'Mon–Sat · 8 AM – 8 PM', href: null },
                ].map((c) => (
                  c.href ? (
                    <a key={c.text} href={c.href}
                      className="flex items-center gap-3 text-sm text-sky-200/80 hover:text-white transition">
                      <c.icon className="w-4 h-4 text-sky-400 shrink-0" /> {c.text}
                    </a>
                  ) : (
                    <p key={c.text} className="flex items-center gap-3 text-sm text-sky-200/80">
                      <c.icon className="w-4 h-4 text-sky-400 shrink-0" /> {c.text}
                    </p>
                  )
                ))}
              </div>
            </div>

            {/* Enquiry form */}
            <div className="lg:col-span-3 rounded-3xl bg-white p-6 sm:p-8 shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-2">Free Enquiry</p>
              <h3 className="font-display font-black text-slate-900 text-2xl mb-1">Book a Free Demo Class</h3>
              <p className="text-slate-500 text-sm mb-6">We respond within 2 hours on working days.</p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FACULTY — only if DB has records
      ══════════════════════════════════════════════════════════════ */}
      {faculty.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-wide">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-3">Our Faculty</p>
                <h2 className="text-3xl font-display font-black text-slate-900">Meet the Teachers</h2>
              </div>
              <Link href="/teachers" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800">
                View all faculty <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {faculty.slice(0, 3).map((p) => (
                <div key={p.name}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition group">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-lg font-black mb-4 shadow-md"
                    style={{ background: 'linear-gradient(135deg, #0a2550, #1e40af)' }}>
                    {p.name.split(/\s+/).slice(0, 2).map((n) => n[0]).join('')}
                  </div>
                  <h3 className="font-display font-black text-slate-900 text-lg">{p.name}</h3>
                  {p.qualification && <p className="text-xs font-semibold text-blue-700 mt-1">{p.qualification}</p>}
                  {p.subjects.length > 0 && <p className="text-sm text-slate-600 mt-2">{p.subjects.join(' · ')}</p>}
                  {p.experience && <p className="text-xs text-slate-400 mt-1">{p.experience}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
