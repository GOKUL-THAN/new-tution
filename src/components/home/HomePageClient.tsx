'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Icon3D, { type Icon3DTone } from '@/components/ui/Icon3D';
import {
  ArrowRight, Search, GraduationCap, BookOpen,
  Globe, CheckCircle2, Phone, Users, Trophy,
  Clock, Atom, Languages, Target, Zap, ChevronRight,
} from 'lucide-react';

// ── Stats strip ────────────────────────────────────────────────────────────
const stats = [
  { value: '2016', label: 'Est. Perumbakkam' },
  { value: 'Perumbakkam', label: 'Chennai, Tamil Nadu' },
  { value: '3', label: 'Boards covered' },
  { value: 'CBSE · IB · IGCSE', label: 'Board pathways' },
  { value: 'JEE · NEET', label: 'Entrance pathways' },
  { value: '3', label: 'Language programmes' },
];

// ── Main programmes ────────────────────────────────────────────────────────
const programmes: {
  icon: typeof BookOpen;
  tone: Icon3DTone;
  imageSrc: string;
  image: string;
  imageAlt: string;
  imageOnRight: boolean;
  badge: string;
  title: string;
  desc: string;
  color: string;
  gradient: string;
  accent: string;
  href: string;
  links: string[];
  linkHrefs: string[];
  highlights: string[];
  fee: string;
}[] = [
  {
    icon: BookOpen,
    tone: 'teal',
    imageSrc: '/icons3d/book.svg',
    image: '/images/programmes/school-tuition.jpg',
    imageAlt: 'Students learning together in a classroom',
    imageOnRight: true,
    badge: 'Classes 6–12',
    title: 'School Tuition',
    desc: 'Build strong academic foundations with board-aligned teaching, personalised attention, and structured exam preparation.',
    color: 'bg-teal-600',
    gradient: 'from-teal-600 to-cyan-700',
    accent: 'from-teal-500 via-emerald-400 to-cyan-400',
    href: '/school-tuition',
    links: ['CBSE', 'IB', 'IGCSE'],
    linkHrefs: ['/boards/cbse', '/boards/ib', '/boards/igcse'],
    highlights: ['CBSE, IB & IGCSE pathways', 'Small batches with individual support', 'Board-focused revision and assessments', 'Classes 6–12 subject specialists'],
    fee: 'From ₹2,000/month',
  },
  {
    icon: Atom,
    tone: 'blue',
    imageSrc: '/icons3d/atom.svg',
    image: '/images/programmes/jee-neet.jpg',
    imageAlt: 'Student preparing for a competitive examination',
    imageOnRight: false,
    badge: 'Engineering & Medical Entrance',
    title: 'JEE / NEET Preparation',
    desc: 'A focused preparation pathway combining concept clarity, exam strategy, regular testing, and detailed performance review.',
    color: 'bg-blue-600',
    gradient: 'from-blue-600 to-indigo-700',
    accent: 'from-blue-500 via-indigo-500 to-violet-500',
    href: '/entrance-exams',
    links: ['JEE Main', 'JEE Advanced', 'NEET UG'],
    linkHrefs: ['/jee-main', '/jee-advanced', '/neet'],
    highlights: ['JEE Main & Advanced preparation', 'NCERT-first NEET UG preparation', 'Chapter drills and full-length mocks', 'Performance analysis and doubt support'],
    fee: 'From ₹5,000/month',
  },
  {
    icon: Languages,
    tone: 'amber',
    imageSrc: '/icons3d/languages.svg',
    image: '/images/programmes/languages.jpg',
    imageAlt: 'Students practising and learning together',
    imageOnRight: false,
    badge: 'Language Subjects',
    title: 'Languages',
    desc: 'Learn Japanese, French, and German through engaging lessons, speaking practice, and clear pathways to internationally recognised exams.',
    color: 'bg-amber-600',
    gradient: 'from-amber-500 to-orange-600',
    accent: 'from-amber-400 via-orange-400 to-rose-400',
    href: '/languages',
    links: ['Japanese', 'German', 'French'],
    linkHrefs: ['/languages/japanese', '/languages/german', '/languages/french'],
    highlights: ['Japanese, French & German programmes', 'Beginner to advanced levels', 'Speaking and listening practice', 'JLPT, DELF & Goethe exam pathways'],
    fee: 'Contact for pricing',
  },
];

// ── Exam quick cards ────────────────────────────────────────────────────────
const examCards = [
  { name: 'JEE Main', auth: 'NTA', desc: 'Gateway to NITs, IIITs. 300 marks, 75 compulsory Q (PCM).', href: '/jee-main', color: 'border-blue-200 bg-blue-50' },
  { name: 'JEE Advanced', auth: 'IIT (rotational)', desc: 'IIT entrance. Paper 1 & 2. Only top 2.5L JEE Main qualifiers eligible.', href: '/jee-advanced', color: 'border-violet-200 bg-violet-50' },
  { name: 'NEET UG', auth: 'NTA', desc: 'MBBS/BDS/AYUSH. 720 marks, 180 compulsory Q (Biology 90, Physics 45, Chemistry 45).', href: '/neet', color: 'border-emerald-200 bg-emerald-50' },
  { name: 'BITSAT', auth: 'BITS Pilani', desc: 'BITS campuses. 390 marks, 130 questions. PCM + English + Logical Reasoning.', href: '/entrance-exams/bitsat', color: 'border-orange-200 bg-orange-50' },
  { name: 'CUET UG', auth: 'NTA', desc: 'Central university admissions. Domain subjects + General Test. Computer-based.', href: '/entrance-exams/cuet-ug', color: 'border-sky-200 bg-sky-50' },
  { name: '25+ More Exams', auth: 'Various', desc: 'CLAT, NDA, GATE, SSC, UPSC, IELTS, TOEFL, SAT, IBPS, UGC NET and more.', href: '/entrance-exams', color: 'border-slate-200 bg-slate-50' },
];

// ── Why GMA pillars ────────────────────────────────────────────────────────
const pillars = [
  { icon: Target, title: 'Concept Clarity First', desc: 'Every chapter taught from first principles — not shortcuts. Deep understanding, not formula memorisation.' },
  { icon: Zap, title: 'Daily Practice Problems', desc: 'DPPs at three difficulty levels after every class. Builds speed and accuracy through consistent practice.' },
  { icon: CheckCircle2, title: 'Weekly Chapter Tests', desc: 'Timed tests every week in board/exam format. Builds exam confidence and reveals weak areas early.' },
  { icon: Trophy, title: 'Error Analysis Sessions', desc: 'Every wrong answer reviewed after each test. Targeted improvement driven by data, not guesswork.' },
  { icon: Users, title: 'Small Batches (Max 15)', desc: 'Never more than 15 students per batch. Every student gets individual attention and 1:1 doubt sessions.' },
];

// ── Boards strip ────────────────────────────────────────────────────────────
const boards = [
  { name: 'CBSE', href: '/boards/cbse', desc: 'National curriculum', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  { name: 'IB', href: '/boards/ib', desc: 'International Baccalaureate', color: 'bg-violet-100 text-violet-800 border-violet-200' },
  { name: 'IGCSE', href: '/boards/igcse', desc: 'Cambridge curriculum', color: 'bg-sky-100 text-sky-800 border-sky-200' },
];

export default function HomePageClient() {
  const router = useRouter();
  const [q, setQ] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : '/search');
  };

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-[#0E3B43] via-[#0F4C5C] to-[#0E3B43] pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(14,59,67,0.84), rgba(15,76,92,0.88)), url("/education-hero-bg.svg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Background blobs */}
        <div className="pointer-events-none absolute -right-24 top-0 h-[500px] w-[500px] rounded-full bg-teal-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        <div className="container-wide relative z-10">
          <div className="max-w-3xl">
            {/* Left — text */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-white/10 px-4 py-2 text-xs font-semibold text-teal-100 mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Perumbakkam, Chennai — Est. 2016
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white leading-[1.06] tracking-tight mb-5">
                Build Skills.{' '}<br />
                <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                  Own the Future.
                </span>
              </h1>
              <p className="text-lg text-teal-100/80 max-w-xl mb-6 leading-relaxed">
                Expert tuition for Classes 6–12 (CBSE, IB, and IGCSE) and dedicated
                JEE & NEET preparation with expert faculty at our Perumbakkam centre.
              </p>

              {/* Search bar */}
              <form onSubmit={handleSearch} className="mb-7 flex max-w-xl items-center gap-2 rounded-2xl border border-white/20 bg-white/10 p-1.5 backdrop-blur-sm">
                <Search className="ml-3 h-4 w-4 shrink-0 text-white/50" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search JEE, NEET, CBSE, Japanese..."
                  aria-label="Search courses, boards, languages, and exams"
                  className="w-full bg-transparent px-2 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
                <button type="submit" className="shrink-0 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-900 hover:bg-amber-300 transition">
                  Search
                </button>
              </form>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Link href="/admissions" className="inline-flex items-center gap-2 bg-amber-400 text-slate-900 px-7 py-3.5 rounded-xl font-black text-sm hover:bg-amber-300 shadow-lg shadow-amber-400/25 transition">
                  Enrol Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition">
                  Free Counselling
                </Link>
                <a href="tel:+919597437333" className="inline-flex items-center gap-2 border border-white/25 text-white px-5 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10 transition">
                  <Phone className="w-4 h-4" /> +91 95974 37333
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── STATS STRIP ──────────────────────────────────────────────── */}
      <section className="bg-white border-b border-slate-100">
        <div className="container-wide py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-slate-100">
            {stats.map((s, i) => (
              <div key={i} className="text-center px-4 py-2">
                <p className="font-display font-black text-brand-700 text-xl sm:text-2xl">{s.value}</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMMES ───────────────────────────────────────────────── */}
      <section className="section-padding bg-gradient-to-b from-slate-50 via-white to-slate-50" id="programmes">
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-4">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-3">
              Every Programme You Need,<br className="hidden sm:block" />{' '}
              <span className="gradient-text">Under One Roof</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">From school tuition to JEE Advanced and NEET UG — taught by subject specialists in small batches at Perumbakkam, Chennai.</p>
          </div>

          <div className="space-y-6">
            {programmes.map((programme) => {
              const content = (
                <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <div className="pointer-events-none absolute right-8 top-8 hidden h-28 w-28 rounded-full border border-slate-100 sm:block" />
                  <div className="pointer-events-none absolute right-14 top-14 hidden h-16 w-16 rounded-full bg-slate-50 sm:block" />
                  <div className="relative mb-6 flex items-center gap-4">
                    <Icon3D
                      icon={programme.icon}
                      tone={programme.tone}
                      size="md"
                      imageSrc={programme.imageSrc}
                      className="ring-4 ring-white"
                    />
                    <span className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-slate-700 shadow-sm">
                      {programme.badge}
                    </span>
                  </div>
                  <h3 className="relative mb-3 font-display text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">{programme.title}</h3>
                  <p className="relative mb-7 max-w-2xl text-base leading-relaxed text-slate-600">{programme.desc}</p>
                  <div className="relative mb-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {programme.highlights.map((highlight) => (
                      <p key={highlight} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        </span>
                        {highlight}
                      </p>
                    ))}
                  </div>
                  <div className="relative flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
                    <Link href={programme.href} className="inline-flex items-center gap-2 rounded-xl bg-brand-800 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-900/20 transition hover:-translate-y-0.5 hover:bg-brand-900 hover:shadow-xl">
                      More Details <ArrowRight className="h-4 w-4" />
                    </Link>
                    <span className="rounded-full bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-600">{programme.fee}</span>
                  </div>
                </div>
              );

              const image = (
                <div className="relative min-h-[320px] overflow-hidden bg-slate-100 lg:min-h-[440px]">
                  <Image
                    src={programme.image}
                    alt={programme.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/35 via-transparent to-white/5" />
                  <div className="absolute bottom-5 left-5 rounded-2xl border border-white/40 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-sm">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
                      Global Minds Academy
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      Learn with clarity. Grow with confidence.
                    </p>
                  </div>
                </div>
              );

              return (
                <article key={programme.title} className="group relative grid overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_18px_50px_-28px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_28px_65px_-30px_rgba(15,76,92,0.38)] lg:grid-cols-2">
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${programme.accent}`} />
                  {programme.imageOnRight ? (
                    <>
                      {content}
                      {image}
                    </>
                  ) : (
                    <>
                      {image}
                      {content}
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BOARDS STRIP ─────────────────────────────────────────────── */}
      <section className="bg-white border-y border-slate-100 py-10">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-700">Education Boards</span>
              <h2 className="text-xl font-display font-black text-slate-900 mt-1">Our 3 Education Boards</h2>
            </div>
            <Link href="/school-tuition" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
              View board details <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {boards.map((b) => (
              <Link key={b.name} href={b.href} className={`rounded-2xl border p-4 text-center hover:shadow-md transition group ${b.color}`}>
                <p className="font-display font-black text-base group-hover:scale-105 transition-transform">{b.name}</p>
                <p className="text-xs mt-1 opacity-70">{b.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXAM PREP ────────────────────────────────────────────────── */}
      <section className="section-padding bg-gray-50" id="exams">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">Crack Exams</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-2">
                Entrance Exam <span className="gradient-text">Preparation</span>
              </h2>
              <p className="text-slate-500 max-w-xl">Expert coaching for every major national entrance exam — with verified patterns, full-length mocks, and GMA batch support.</p>
            </div>
            <Link href="/entrance-exams" className="inline-flex items-center gap-2 border-2 border-slate-300 bg-white text-slate-700 px-5 py-2.5 rounded-xl font-semibold text-sm hover:border-brand-400 hover:text-brand-700 shrink-0 transition">
              All 25+ Exams <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {examCards.map((ex) => (
              <Link
                key={ex.name}
                href={ex.href}
                className={`relative overflow-hidden rounded-2xl border p-5 hover:shadow-md hover:-translate-y-0.5 transition group ${ex.color}`}
                style={{
                  backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.94), rgba(255,255,255,0.72)), url("/exam-card-bg.svg")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'right bottom',
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-lg group-hover:text-brand-700 transition">{ex.name}</h3>
                    <p className="text-xs text-slate-500 font-medium">Conducted by: {ex.auth}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-500 shrink-0 mt-0.5 transition" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{ex.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-600">
                  Start Preparing <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY GMA ──────────────────────────────────────────────────── */}
      <section className="section-padding bg-white" id="why-gma">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4">Why Choose GMA</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-5">
                Our 5-Step Teaching<br /><span className="gradient-text">Methodology</span>
              </h2>
              <p className="text-slate-500 mb-8 leading-relaxed">Every GMA student follows this structured cycle — repeated for each chapter throughout the year. It is what separates coaching that works from coaching that just covers content.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: GraduationCap, tone: 'teal' as Icon3DTone, label: 'Expert Teachers', val: '8–12 yrs avg exp' },
                  { icon: Users, tone: 'blue' as Icon3DTone, label: 'Small Batches', val: 'Max 15 students' },
                  { icon: Clock, tone: 'amber' as Icon3DTone, label: 'Flexible Timing', val: 'Morning, Evening, Weekend' },
                  { icon: Globe, tone: 'emerald' as Icon3DTone, label: 'Learning Support', val: 'Student-focused' },
                ].map((item) => (
                  <div key={item.label} className="group flex items-center gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <Icon3D
                      icon={item.icon}
                      tone={item.tone}
                      size="sm"
                      imageSrc={
                        item.label === 'Expert Teachers'
                          ? '/icons3d/users.svg'
                          : item.label === 'Small Batches'
                            ? '/icons3d/users.svg'
                            : item.label === 'Flexible Timing'
                              ? '/icons3d/calendar.svg'
                              : '/icons3d/book.svg'
                      }
                    />
                    <div>
                      <p className="text-xs text-slate-600">{item.label}</p>
                      <p className="font-bold text-slate-900 text-sm">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link href="/about" className="inline-flex items-center gap-2 bg-brand-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-brand-700 transition shadow-md">
                  About the Academy <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/teachers" className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-6 py-3 rounded-xl font-semibold text-sm hover:border-brand-400 transition">
                  Meet Our Teachers
                </Link>
              </div>
            </div>

            {/* Right — methodology steps */}
            <div className="space-y-4">
              {pillars.map((p, i) => (
                <div key={p.title} className="flex items-start gap-4 bg-white rounded-2xl border border-slate-100 p-5 shadow-xs hover:shadow-md hover:border-brand-200 transition">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-brand-700 flex items-center justify-center shrink-0 shadow-md">
                    <span className="text-white font-black text-sm">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 mb-1">{p.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="ml-auto shrink-0">
                    <Icon3D
                      icon={p.icon}
                      tone="teal"
                      size="sm"
                      imageSrc={
                        p.title === 'Concept Clarity First'
                          ? '/icons3d/book.svg'
                          : p.title === 'Daily Practice Problems'
                            ? '/icons3d/atom.svg'
                            : p.title === 'Weekly Chapter Tests'
                              ? '/icons3d/calendar.svg'
                              : p.title === 'Error Analysis Sessions'
                                ? '/icons3d/dashboard.svg'
                                : '/icons3d/users.svg'
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK CONTACT STRIP ──────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-brand-700 to-brand-800 py-10">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h3 className="font-display font-black text-white text-xl mb-1">Ready to Book a Free Demo Class?</h3>
              <p className="text-teal-100/80 text-sm">Call us or fill the enquiry form — we respond within 2 hours on working days.</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:+919597437333" className="inline-flex items-center gap-2 bg-white text-brand-800 px-6 py-3 rounded-xl font-bold text-sm hover:bg-amber-50 transition shadow-lg">
                <Phone className="w-4 h-4" /> +91 95974 37333
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white/10 transition">
                Send Enquiry <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}