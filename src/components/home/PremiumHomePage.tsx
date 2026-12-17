
import { T } from '@/components/site/SiteText';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, Atom, BookOpen, Languages, Phone,
  CheckCircle2, Users, MapPin, ExternalLink,
  Star, Quote, Award, Sparkles,
  FlaskConical, Target, GraduationCap, Zap,
  ShieldCheck, Clock, Globe, Trophy,
} from 'lucide-react';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { getAllContent, getContact } from '@/lib/content/server';
import { telHref } from '@/lib/content/schema';
import BackgroundVideo from '@/components/media/BackgroundVideo';
import PhotoMarquee from '@/components/media/PhotoMarquee';

/* Text is edited in the admin portal (Website Content). Colours and icons stay here. */

const PROGRAMME_STYLES = [
  { grad: 'from-[#0a2550] to-[#1e40af]', light: 'bg-blue-50 text-blue-700 border-blue-200' },
  { grad: 'from-[#0d1b2a] to-[#1b4332]', light: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { grad: 'from-[#1a0a2e] to-[#4c1d95]', light: 'bg-violet-50 text-violet-700 border-violet-200' },
];
const EXAM_COLOURS = ['blue', 'indigo', 'emerald', 'orange', 'sky', 'slate'].map(
  (c) => ({ blue: 'bg-blue-50 border-blue-200 text-blue-900', indigo: 'bg-indigo-50 border-indigo-200 text-indigo-900', emerald: 'bg-emerald-50 border-emerald-200 text-emerald-900', orange: 'bg-orange-50 border-orange-200 text-orange-900', sky: 'bg-sky-50 border-sky-200 text-sky-900', slate: 'bg-slate-50 border-slate-200 text-slate-900' })[c],
);
const AVATAR_COLOURS = ['from-emerald-500 to-teal-600', 'from-blue-500 to-indigo-600', 'from-violet-500 to-purple-600'];
const WHY_ICONS = [Users, Zap, ShieldCheck, Trophy, Globe, Clock];
const FLOAT_CARDS = ['-left-6 top-12 border-white/15 bg-white/10', '-right-4 top-24 border-white/15 bg-white/10', '-left-4 bottom-20 border-sky-400/40 bg-sky-400/20', '-right-6 bottom-10 border-white/15 bg-white/10'];

const lines = (value = '') => value.split('\n').map((line) => line.trim()).filter(Boolean);
const initials = (name = '') => name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();

/* ─── component ─────────────────────────────────────────────────────────── */

export default async function PremiumHomePage() {
  const content = await getAllContent();
  const contact = await getContact();
  const hero = content['home.hero'][0] ?? {};
  const stats = content['home.stats'];
  const programmes = content['home.programmes'];
  const stories = content['home.stories'];
  const exams = content['home.exams'];
  const why = content['home.why'];

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════
          HERO — Full-bleed dark gradient + real photo collage overlay
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative isolate overflow-hidden pt-20 sm:pt-24"
        style={{ background: 'linear-gradient(135deg, #102A43 0%, #163A63 55%, #2563EB 100%)' }}>

        {/* Classroom video under a navy veil so the headline stays readable */}
        <BackgroundVideo id="35954" />
        <div className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(100deg, rgba(7,18,45,0.94) 0%, rgba(13,34,82,0.82) 50%, rgba(29,78,216,0.4) 100%)' }} />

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
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-sky-200"><T>{hero.badge}</T></span>
            </div>

            <h1 className="font-display font-black leading-[1.03] tracking-tight text-white text-5xl sm:text-6xl lg:text-7xl">
              <T>{hero.titleTop}</T><br />
              <span style={{ background: 'linear-gradient(90deg, #38BDF8 0%, #60A5FA 55%, #2563EB 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <T>{hero.titleBottom}</T>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-sky-100/80 lg:mx-0">
              <T>{hero.text}</T>
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/school-tuition"
                className="btn-highlight inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-black text-slate-950 shadow-lg shadow-sky-500/30 transition hover:-translate-y-0.5 hover:shadow-xl">
                <T>Explore Programmes</T>{' '}<ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#connect"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/20 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10">
                <T>Free Counselling</T>
              </Link>
              <a href={telHref(contact.phone)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-sm transition hover:bg-white/8">
                <Phone className="h-4 w-4" /> <T>{contact.phone}</T>
              </a>
            </div>

            {/* Trust chips */}
            <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
              {(hero.chips ?? '').split(',').map((t) => t.trim()).filter(Boolean).map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-xs font-semibold text-white/70 backdrop-blur-sm">
                  <ShieldCheck className="h-3 w-3 text-sky-400" /> <T>{t}</T>
                </span>
              ))}
            </div>
          </div>

          {/* Right — real photo + floating cards */}
          <div className="relative hidden min-h-[480px] items-center justify-center lg:flex">
            {/* Real photo — students in classroom (Unsplash, free to use) */}
            <div className="relative h-[400px] w-[380px] overflow-hidden rounded-3xl shadow-2xl shadow-black/50">
              <Image
                src="/media/photos/students-class.jpg"
                alt="Students studying together in a classroom"
                fill
                sizes="380px"
                className="object-cover ken-burns"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07163a]/60 via-transparent to-transparent" />
            </div>

            {/* Floating stat cards */}
            {stats.slice(0, 4).map((s, i) => (
              <div key={i} className={`absolute rounded-2xl border px-4 py-3 backdrop-blur-xl shadow-xl ${FLOAT_CARDS[i]}`}>
                <p className={`font-black text-white ${i < 2 ? 'text-2xl' : 'text-sm'}`}><T>{s.value}</T></p>
                <p className="text-xs font-semibold text-sky-200"><T>{s.sub}</T></p>
              </div>
            ))}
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
            {stats.map((s, i) => (
              <div key={i} className="flex-1 min-w-[120px] px-4 py-5 text-center group">
                <p className="font-display font-black text-brand-700 text-xl sm:text-2xl group-hover:scale-105 transition-transform"><T>{s.value}</T></p>
                <p className="text-xs text-slate-500 font-medium mt-0.5"><T>{s.sub}</T></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Running photos */}
      <div className="bg-white"><PhotoMarquee /></div>

      {/* ══════════════════════════════════════════════════════════════
          PROGRAMMES — 3 large cards with real photos
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-padding bg-slate-50" id="programmes">
        <div className="container-wide">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />{' '}<T>Our Programmes</T>
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-3">
              <T>Every pathway,</T><br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">{' '}<T>one centre</T></span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg"><T>From school boards to competitive entrances — confirm current availability with our admissions team.</T></p>
          </div>

          {/* Programme cards */}
          <div className="space-y-6">
            {programmes.map((p, idx) => {
              const style = PROGRAMME_STYLES[idx % PROGRAMME_STYLES.length];
              const pills = lines(p.pills).map((line) => {
                const [label, link] = line.split('|').map((part) => part.trim());
                return { l: label, h: link?.startsWith('/') ? link : p.href || '/' };
              });
              const imgRight = idx % 2 === 0;
              return (
                <div key={p.title}
                  className="group grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 lg:grid-cols-2">
                  {/* Top colour accent */}
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.grad} opacity-0 group-hover:opacity-100 transition-opacity`} />

                  {/* Content side */}
                  <div className={`flex flex-col justify-center p-7 sm:p-10 ${imgRight ? 'lg:order-1' : 'lg:order-2'}`}>
                    <span className={`inline-block w-fit px-3 py-1 rounded-full border text-xs font-bold mb-4 ${style.light}`}><T>{p.eyebrow}</T></span>
                    <h3 className="font-display font-black text-slate-900 text-3xl mb-3"><T>{p.title}</T></h3>
                    <p className="text-slate-600 leading-relaxed mb-6"><T>{p.desc}</T></p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {pills.map((pill) => (
                        <Link key={pill.l} href={pill.h}
                          className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-blue-50 hover:text-blue-700 border border-transparent hover:border-blue-200 transition">
                          <T>{pill.l}</T>
                        </Link>
                      ))}
                    </div>
                    <Link href={p.href || '/'}
                      className="inline-flex items-center gap-2 font-bold text-sm text-brand-700 hover:text-brand-800 group-hover:gap-3 transition-all">
                      <T>View full programme</T>{' '}<ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Photo side */}
                  <div className={`relative min-h-[260px] lg:min-h-[340px] overflow-hidden ${imgRight ? 'lg:order-2' : 'lg:order-1'}`}>
                    {p.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    {/* Overlay badge */}
                    <div className="absolute bottom-4 left-4 rounded-xl border border-white/40 bg-white/90 px-3 py-2 backdrop-blur-sm shadow-lg">
                      <p className="text-xs font-black text-slate-900"><T>{p.eyebrow}</T></p>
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
      {stories.length > 0 && (
      <section className="section-padding" id="stories"
        style={{ background: 'linear-gradient(135deg, #102A43 0%, #163A63 55%, #2563EB 100%)' }}>
        <div className="container-wide">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Star className="w-3.5 h-3.5 fill-current" />{' '}<T>Real Student Stories</T>
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white mb-3">
              <T>What Students</T>{' '}
              <span style={{ background: 'linear-gradient(90deg, #38BDF8, #2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <T>Are Saying</T>
              </span>
            </h2>
            <p className="text-blue-100/60 max-w-xl mx-auto"><T>Experiences from students who prepared at Global Minds Academy.</T></p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {stories.map((s, i) => (
              <article key={s.name}
                className="flex flex-col rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition group">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map((i) => <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" />)}
                </div>
                <Quote className="w-7 h-7 text-amber-400/40 fill-current mb-3" />
                <p className="text-blue-100/80 text-sm leading-relaxed flex-1 mb-5">
                  &ldquo;<T>{s.quote}</T>&rdquo;
                </p>
                {/* Achievement badge */}
                <div className="flex items-center gap-2 rounded-xl bg-white/8 border border-white/10 px-3 py-2 mb-4">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <p className="text-xs font-bold text-amber-200"><T>{s.badge}</T></p>
                </div>
                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${AVATAR_COLOURS[i % AVATAR_COLOURS.length]} flex items-center justify-center text-white text-xs font-black shrink-0 shadow-lg`}>
                    <T>{initials(s.name)}</T>
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm"><T>{s.name}</T></p>
                    <p className="text-xs text-blue-200/50"><T>{s.loc}</T> · <T>{s.category}</T></p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link href="/results"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition">
              <T>View all student results</T>{' '}<ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* ══════════════════════════════════════════════════════════════
          EXAM PREP — bright cards on white
      ══════════════════════════════════════════════════════════════ */}
      <section className="section-padding bg-white" id="exams">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
                <FlaskConical className="w-3.5 h-3.5" />{' '}<T>Crack Exams</T>
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-2">
                <T>Entrance exam preparation</T>
              </h2>
              <p className="text-slate-500 max-w-xl"><T>Expert coaching for every major national entrance — with verified patterns, full-length mocks, and GMA batch support.</T></p>
            </div>
            <Link href="/entrance-exams"
              className="inline-flex items-center gap-2 border-2 border-slate-200 bg-white text-slate-700 px-5 py-2.5 rounded-xl font-semibold text-sm hover:border-blue-300 hover:text-blue-700 shrink-0 transition">
              <T>All 25+ Exams</T>{' '}<ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {exams.map((ex, i) => (
              <Link key={ex.name} href={ex.href || '/entrance-exams'}
                className={`group rounded-2xl border p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all ${EXAM_COLOURS[i % EXAM_COLOURS.length]}`}>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display font-bold text-lg group-hover:opacity-80 transition"><T>{ex.name}</T></h3>
                    <p className="text-xs opacity-60 font-medium"><T>{ex.auth}</T></p>
                  </div>
                  <span className="shrink-0 text-[10px] font-black uppercase tracking-widest opacity-50 mt-1"><T>{ex.tag}</T></span>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-bold opacity-90 group-hover:opacity-100 transition">
                  <T>Prepare now</T>{' '}<ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Video band */}
      <section className="relative isolate overflow-hidden py-24 sm:py-32 text-center">
        <BackgroundVideo id="4619" />
        <div className="absolute inset-0 bg-[#07122d]/70" />
        <div className="container-wide relative">
          <h2 className="font-display font-black text-white text-4xl sm:text-6xl"><T>Learn. Practise. Achieve.</T></h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white"><T>Concept classes, regular tests and doubt clearing for boards and entrance exams.</T></p>
          <Link href="/admissions" className="btn-highlight mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-black">
            <T>Apply for Admission</T>{' '}<ArrowRight className="h-4 w-4" />
          </Link>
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
                src="/media/photos/classroom.jpg"
                alt="A teacher leading a small class"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              {/* Overlay info */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/25 bg-slate-950/45 p-4 backdrop-blur-md">
                <p className="font-display font-black text-white text-lg"><T>Max 15 students per batch</T></p>
                <p className="text-white/70 text-sm mt-0.5"><T>Personalised attention guaranteed — always</T></p>
              </div>
            </div>

            {/* Right — why points */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-4">
                <Award className="w-3.5 h-3.5" />{' '}<T>Why Choose GMA</T>
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mb-6">
                <T>What makes us</T><br />
                <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent"><T>different</T></span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {why.map((w, i) => {
                  const WhyIcon = WHY_ICONS[i % WHY_ICONS.length];
                  return (
                  <div key={i}
                    className="flex items-start gap-3 bg-white rounded-2xl border border-slate-100 p-4 shadow-xs hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition group">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition group-hover:scale-110"
                      style={{ background: 'linear-gradient(135deg, #0a2550, #1e40af)' }}>
                      <WhyIcon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm"><T>{w.title}</T></p>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed"><T>{w.desc}</T></p>
                    </div>
                  </div>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-3 mt-7">
                <Link href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white shadow-md transition hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(135deg, #0a2550, #1e40af)' }}>
                  <T>About the Academy</T>{' '}<ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/teachers"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-700 border-2 border-slate-200 bg-white hover:border-blue-300 transition">
                  <T>Meet Our Teachers</T>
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
        style={{ background: 'linear-gradient(135deg, #102A43 0%, #163A63 55%, #2563EB 100%)' }}>
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-8 items-start">

            {/* Location card */}
            <div className="lg:col-span-2">
              <p className="text-xs font-bold uppercase tracking-widest text-sky-300 mb-3"><T>Our Centre</T></p>
              <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/6 backdrop-blur-sm">
                {/* Real map photo */}
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src="/media/photos/library-walk.jpg"
                    alt=""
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
                  <p className="font-display font-black text-white text-base"><T>{contact.city}</T></p>
                  <p className="text-xs text-sky-200/70 mt-1 mb-4"><T>{contact.address}</T></p>
                  <div className="flex gap-2">
                    <a href={contact.mapUrl}
                      target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-bold px-3 py-2.5 rounded-xl transition text-slate-900"
                      style={{ background: 'linear-gradient(135deg, #38BDF8, #2563EB)' }}>
                      <ExternalLink className="w-3.5 h-3.5" />{' '}<T>Open in Maps</T>
                    </a>
                    <a href={telHref(contact.phone)}
                      className="flex-1 flex items-center justify-center gap-1.5 border border-white/15 text-white text-xs font-bold px-3 py-2.5 rounded-xl hover:bg-white/10 transition">
                      <Phone className="w-3.5 h-3.5" />{' '}<T>Call Us</T>
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick contact info */}
              <div className="mt-5 space-y-3">
                {[
                  { icon: Phone, text: contact.phone, href: telHref(contact.phone) },
                  { icon: Globe, text: contact.email, href: `mailto:${contact.email}` },
                  { icon: Clock, text: contact.hours, href: null },
                ].map((c) => (
                  c.href ? (
                    <a key={c.text} href={c.href}
                      className="flex items-center gap-3 text-sm text-sky-200/80 hover:text-white transition">
                      <c.icon className="w-4 h-4 text-sky-400 shrink-0" /> <T>{c.text}</T>
                    </a>
                  ) : (
                    <p key={c.text} className="flex items-center gap-3 text-sm text-sky-200/80">
                      <c.icon className="w-4 h-4 text-sky-400 shrink-0" /> <T>{c.text}</T>
                    </p>
                  )
                ))}
              </div>
            </div>

            {/* Enquiry form */}
            <div className="lg:col-span-3 rounded-3xl bg-white p-6 sm:p-8 shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-2"><T>Free Enquiry</T></p>
              <h3 className="font-display font-black text-slate-900 text-2xl mb-1"><T>Book a Free Demo Class</T></h3>
              <p className="text-slate-500 text-sm mb-6"><T>We respond within 2 hours on working days.</T></p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
