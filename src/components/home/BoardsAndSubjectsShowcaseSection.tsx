import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Globe,
  Laptop,
  MapPin,
  School,
} from 'lucide-react';

const featuredBoards = [
  {
    name: 'CBSE Board',
    classes: 'Classes 6–12 (1–5 on confirmation)',
    desc: 'NCERT-aligned concepts, chapter DPPs, weekly board-format tests, and JEE/NEET synergy.',
    href: '/boards/cbse',
    tag: 'National Curriculum',
  },
  {
    name: 'IB MYP & Diploma',
    classes: 'MYP 6–10 · DP 11–12',
    desc: 'Bespoke online 1:1 & small-group coaching for Sciences, Maths AA/AI, IA, EE, and TOK.',
    href: '/boards/ib',
    tag: 'International',
  },
  {
    name: 'Cambridge IGCSE & A Level',
    classes: 'Lower Secondary · IGCSE · AS/A',
    desc: 'Past-paper strategy with Cambridge mark-scheme insights for Sciences, Maths, and English.',
    href: '/boards/igcse',
    tag: 'Cambridge',
  },
];

const coreSubjects = [
  { name: 'Mathematics', href: '/subjects/mathematics' },
  { name: 'Physics', href: '/subjects/physics' },
  { name: 'Chemistry', href: '/subjects/chemistry' },
  { name: 'Biology', href: '/subjects/biology' },
  { name: 'English', href: '/languages/english' },
  { name: 'Tamil', href: '/languages/tamil' },
  { name: 'Computer Science', href: '/subjects/computer-science' },
  { name: 'Accountancy', href: '/subjects/accountancy' },
  { name: 'Economics', href: '/subjects/economics' },
  { name: 'Japanese (JLPT)', href: '/languages/japanese' },
  { name: 'German (Goethe)', href: '/languages/german' },
  { name: 'French (DELF)', href: '/languages/french' },
];

export default function BoardsAndSubjectsShowcaseSection() {
  return (
    <section className="section-padding bg-white border-b border-slate-200/80" id="boards-subjects">
      <div className="container-wide space-y-14">
        {/* School Boards */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700 mb-2 flex items-center gap-1.5">
                <School className="h-4 w-4" />
                School Boards &amp; Subject Pathways
              </p>
              <h2 className="section-title">
                Dedicated Tuition by <span className="gradient-text">Board &amp; Subject</span>
              </h2>
              <p className="section-subtitle mt-2">
                Separate, syllabus-accurate batches without mixing curricula across boards.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/boards" className="btn-secondary text-xs px-4 py-2.5">
                Explore All Boards <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/subjects" className="btn-primary text-xs px-4 py-2.5">
                All Subjects
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredBoards.map((b) => (
              <Link
                key={b.name}
                href={b.href}
                className="group rounded-3xl border border-slate-200 bg-slate-50/70 p-6 hover:bg-white hover:border-brand-300 hover:shadow-lg transition flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-block rounded-full bg-white border border-slate-200 px-3 py-1 text-[11px] font-bold text-brand-700 mb-3">
                    {b.tag}
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-brand-700 mb-1">
                    {b.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mb-3">{b.classes}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                  View Curriculum <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Subjects Strip */}
        <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h3 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-brand-700" />
              Browse Subjects &amp; Language Tracks
            </h3>
            <Link href="/classes" className="text-xs font-bold text-brand-700 hover:underline">
              Browse by Class (6–12) →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {coreSubjects.map((sub) => (
              <Link
                key={sub.name}
                href={sub.href}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:border-brand-400 hover:bg-teal-50/50 hover:text-brand-800 transition"
              >
                {sub.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Learning Modes: Offline vs Online */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-teal-200 bg-gradient-to-br from-teal-50/70 to-white p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-800 mb-2">
                <MapPin className="h-4 w-4" /> Offline Classroom Learning
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                Perumbakkam Centre, Chennai
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                In-person small batches capped at 15 students, weekly paper-pencil / OMR drills, and direct 1:1 doubt resolution.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-teal-600" /> Morning, evening &amp; weekend batches</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-teal-600" /> Bi-weekly parent progress updates</li>
              </ul>
            </div>
            <Link href="/offline-classes" className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 hover:underline">
              Explore Offline Classes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50/70 to-white p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-800 mb-2">
                <Laptop className="h-4 w-4" /> Live Online &amp; Hybrid LMS
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                Interactive Classes Anywhere in India
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Attend live online sessions backed by recorded lessons, downloadable study PDFs, Practice Hub, and CBT mocks.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li className="flex items-center gap-2"><Globe className="h-3.5 w-3.5 text-blue-600" /> Synchronised Student &amp; Parent Portals</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-blue-600" /> Error Notebook &amp; weak-topic analytics</li>
              </ul>
            </div>
            <Link href="/online-learning" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-800 hover:underline">
              Explore Online Learning <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
