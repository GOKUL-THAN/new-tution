import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Trophy,
} from 'lucide-react';

const pillars = [
  {
    icon: BookOpen,
    badge: 'School Tuitions',
    title: 'Board-Aligned Classes 6–12',
    description:
      'Dedicated batches for CBSE, ICSE / ISC, Tamil Nadu Samacheer Kalvi, plus bespoke online support for IB and Cambridge IGCSE.',
    links: [
      { label: 'All Boards', href: '/boards' },
      { label: 'CBSE', href: '/boards/cbse' },
      { label: 'Batches & Fees', href: '/batches' },
    ],
    accent: 'from-teal-50 to-emerald-50 border-teal-200/70',
    iconClass: 'bg-teal-600 text-white',
  },
  {
    icon: Award,
    badge: 'Crack Exams',
    title: 'JEE Main, Advanced & NEET UG',
    description:
      'Updated NTA-aligned mock tests (75 compulsory Q for JEE Main; 180 compulsory Q for NEET UG), DPPs, and Error Notebook analytics.',
    links: [
      { label: 'JEE Main', href: '/jee-main' },
      { label: 'NEET UG', href: '/neet' },
      { label: 'Practice Hub', href: '/practice' },
    ],
    accent: 'from-amber-50 to-orange-50 border-amber-200/70',
    iconClass: 'bg-amber-600 text-white',
  },
  {
    icon: Globe,
    badge: 'Languages',
    title: 'English, Tamil & Global Pathways',
    description:
      'Structured modules, audio pronunciation, and exam-prep tracks for English, Tamil, Japanese (JLPT N5–N1), German (A1–C2), and French (A1–C2).',
    links: [
      { label: 'Language Hub', href: '/languages' },
      { label: 'Japanese', href: '/languages/japanese' },
      { label: 'German', href: '/languages/german' },
    ],
    accent: 'from-sky-50 to-indigo-50 border-sky-200/70',
    iconClass: 'bg-sky-600 text-white',
  },
  {
    icon: Trophy,
    badge: 'Beyond Textbooks',
    title: 'Activities, Olympiads & Career Guide',
    description:
      'Robotics, coding, public speaking, IMO/NSO/IEO Olympiads, college comparison (IIT/NIT/AIIMS), and career path guidance.',
    links: [
      { label: 'Activities', href: '/activities' },
      { label: 'Olympiads', href: '/olympiads' },
      { label: 'College Guide', href: '/college-guide' },
    ],
    accent: 'from-violet-50 to-purple-50 border-violet-200/70',
    iconClass: 'bg-violet-600 text-white',
  },
];

const journeySteps = [
  {
    step: '01',
    title: 'Diagnostic & Counselling',
    desc: 'Take an online diagnostic assessment or speak with our Chennai faculty to benchmark current mastery.',
  },
  {
    step: '02',
    title: 'Small-Batch Allocation',
    desc: 'Join an offline Perumbakkam classroom or live online hybrid batch capped at 15 students.',
  },
  {
    step: '03',
    title: 'Lessons, Practice & CBT Mocks',
    desc: 'Study structured modules, solve chapter drills, and attempt timed CBT tests with instant explanations.',
  },
  {
    step: '04',
    title: 'Parent & Mentor Tracking',
    desc: 'Track attendance, assignment grades, weak-topic analytics, and fee records in real time.',
  },
];

export default function AcademicEcosystemSection() {
  return (
    <section className="section-padding bg-slate-50 border-y border-slate-200/80" id="ecosystem">
      <div className="container-wide space-y-16">
        <div>
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
              <Sparkles className="h-3.5 w-3.5 text-accent-500" />
              Complete Academic Ecosystem
            </p>
            <h2 className="section-title mb-3">
              Everything Your Learning Journey Needs <span className="gradient-text">in One Place</span>
            </h2>
            <p className="section-subtitle mx-auto">
              From daily school tuition and spoken languages to competitive national entrances and career guidance.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((p) => (
              <div
                key={p.title}
                className={`rounded-3xl border bg-gradient-to-br ${p.accent} p-7 shadow-sm transition hover:shadow-md flex flex-col justify-between gap-5`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${p.iconClass} shadow-sm`}>
                      <p.icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{p.badge}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-2">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{p.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 border border-slate-200/80 hover:border-brand-400 hover:text-brand-700 transition"
                    >
                      {l.label} <ArrowRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Learning Workflow */}
        <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700 mb-1.5 flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" />
                Structured Progression
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                How Global Minds Academy Works
              </h3>
            </div>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900"
            >
              View Admission Process <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map((s) => (
              <div key={s.step} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
                <span className="inline-block font-mono text-xs font-black text-brand-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-lg mb-3">
                  STEP {s.step}
                </span>
                <h4 className="font-display font-bold text-slate-900 mb-1.5">{s.title}</h4>
                <p className="text-xs leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Centre & Support Strip */}
        <div className="rounded-3xl bg-brand-800 text-white p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4" />
              Perumbakkam Centre &amp; Live Online Campus
            </p>
            <h3 className="font-display text-2xl font-bold">Speak Directly With Our Academic Team</h3>
            <p className="text-sm text-teal-100/85">
              Offline small batches (max 15 students) in Perumbakkam and interactive live online classes across India.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
            <a
              href="tel:+919597437333"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 font-bold text-slate-900 hover:bg-slate-50 transition"
            >
              <Phone className="h-4 w-4 text-brand-700" /> +91 95974 37333
            </a>
            <a
              href="mailto:globalminds.learn@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/25 px-4 py-3 font-semibold text-white hover:bg-white/20 transition"
            >
              <Mail className="h-4 w-4 text-amber-300" /> globalminds.learn@gmail.com
            </a>
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-teal-50">
              <MapPin className="h-4 w-4 text-amber-300" /> Chennai, Tamil Nadu, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
