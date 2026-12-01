import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  ArrowRight, Stethoscope, BookOpen, CheckCircle2, BarChart3,
  FileText, ClipboardCheck, Users, Zap, Phone, AlertCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'NEET UG Preparation — Biology, Physics & Chemistry | Global Minds Academy',
  description:
    'Comprehensive NEET UG preparation at Global Minds Academy, Perumbakkam Chennai. Full Biology, Physics & Chemistry syllabus, NCERT-first strategy, mock tests, small batches. Classes 11–12 & Dropper batches from ₹5,000/month.',
};

const questionPattern = [
  {
    subject: 'Biology',
    color: 'bg-emerald-600',
    light: 'bg-emerald-50 border-emerald-200',
    sections: [
      { section: 'Section A — Botany', total: '35 Q', attempt: '35 Q', marks: '35 × 4 = 140' },
      { section: 'Section B — Botany (optional)', total: '15 Q', attempt: '10 Q max', marks: '10 × 4 = 40' },
      { section: 'Section A — Zoology', total: '35 Q', attempt: '35 Q', marks: '35 × 4 = 140' },
      { section: 'Section B — Zoology (optional)', total: '15 Q', attempt: '10 Q max', marks: '10 × 4 = 40' },
    ],
    totalQ: '100 (attempt 90)',
    totalMarks: '360',
    note: 'Biology carries 50% of the total marks — the single most important subject in NEET.',
  },
  {
    subject: 'Physics',
    color: 'bg-blue-600',
    light: 'bg-blue-50 border-blue-200',
    sections: [
      { section: 'Section A', total: '35 Q', attempt: '35 Q', marks: '35 × 4 = 140' },
      { section: 'Section B (optional)', total: '15 Q', attempt: '10 Q max', marks: '10 × 4 = 40' },
    ],
    totalQ: '50 (attempt 45)',
    totalMarks: '180',
    note: 'Physics often differentiates high scorers — application-based Mechanics and Optics are high weightage.',
  },
  {
    subject: 'Chemistry',
    color: 'bg-violet-600',
    light: 'bg-violet-50 border-violet-200',
    sections: [
      { section: 'Section A', total: '35 Q', attempt: '35 Q', marks: '35 × 4 = 140' },
      { section: 'Section B (optional)', total: '15 Q', attempt: '10 Q max', marks: '10 × 4 = 40' },
    ],
    totalQ: '50 (attempt 45)',
    totalMarks: '180',
    note: 'Organic Chemistry (Class 12) and Physical Chemistry calculations are the most scoring sections.',
  },
];

const importantChapters = [
  {
    subject: 'Biology (Botany + Zoology)',
    color: 'text-emerald-700',
    chapters: [
      'Human Physiology (Digestion, Respiration, Circulation, Excretion)',
      'Genetics & Evolution (Mendelian Genetics, DNA Structure, Gene Expression)',
      'Plant Physiology (Photosynthesis, Respiration, Growth)',
      'Reproduction in Organisms & Sexual Reproduction in Plants',
      'Human Reproduction & Reproductive Health',
      'Ecology (Ecosystems, Biodiversity, Environmental Issues)',
      'Cell Biology (Cell Division, Biomolecules)',
      'Structural Organisation in Plants & Animals',
    ],
  },
  {
    subject: 'Physics',
    color: 'text-blue-700',
    chapters: [
      'Laws of Motion & Friction',
      'Work, Energy & Power',
      'Electrostatics (Electric Field, Potential, Capacitance)',
      'Current Electricity',
      'Ray Optics & Optical Instruments',
      'Modern Physics (Dual Nature, Atomic Models, Nuclear Physics)',
      'Magnetic Effects of Current',
      'Waves & Sound',
    ],
  },
  {
    subject: 'Chemistry',
    color: 'text-violet-700',
    chapters: [
      'Some Basic Concepts — Mole Concept & Stoichiometry',
      'Organic Chemistry — General Organic Chemistry (GOC)',
      'Aldehydes, Ketones & Carboxylic Acids',
      'Biomolecules (Carbohydrates, Proteins, Nucleic Acids)',
      'Chemical Bonding & Molecular Structure',
      'Coordination Compounds',
      'Equilibrium (Chemical & Ionic)',
      'Electrochemistry',
    ],
  },
];

const batches = [
  {
    name: 'Foundation Year 1 (Class 11)',
    eligibility: 'Students entering Class 11 (PCB stream)',
    duration: '12 months (June – May)',
    format: 'Offline (Perumbakkam) + Online recordings',
    frequency: '5 days/week · 2 hrs/day',
    fee: '₹5,000/month',
    color: 'bg-emerald-50 border-emerald-300',
    badge: 'bg-emerald-100 text-emerald-800',
  },
  {
    name: 'Foundation Year 2 (Class 12)',
    eligibility: 'Students in Class 12 (continuing or new)',
    duration: '12 months (June – May)',
    format: 'Offline (Perumbakkam) + Online recordings',
    frequency: '5 days/week · 2.5 hrs/day',
    fee: '₹5,500/month',
    color: 'bg-blue-50 border-blue-300',
    badge: 'bg-blue-100 text-blue-800',
  },
  {
    name: 'Two-Year Integrated',
    eligibility: 'Students entering Class 11 (early enrolment)',
    duration: '24 months',
    format: 'Offline + Online',
    frequency: '5 days/week',
    fee: '₹4,800/month (bundled)',
    color: 'bg-cyan-50 border-cyan-300',
    badge: 'bg-cyan-100 text-cyan-800',
  },
  {
    name: 'Dropper Batch',
    eligibility: 'Class 12 passouts appearing for NEET again',
    duration: '10 months (Aug – May)',
    format: 'Offline (Perumbakkam) · Intensive',
    frequency: '6 days/week · 3 hrs/day',
    fee: '₹6,000/month',
    color: 'bg-rose-50 border-rose-300',
    badge: 'bg-rose-100 text-rose-800',
  },
];

const ncertStrategy = [
  {
    point: 'Read NCERT from Line 1',
    detail: 'Every word in NCERT Biology matters for NEET. We read and annotate the full NCERT text — no chapter is skipped.',
  },
  {
    point: 'Bold & Italicised Terms',
    detail: 'All bold/italicised terms are potential MCQ options. Our notes flag every one of them with examples.',
  },
  {
    point: 'Diagrams Are Marks',
    detail: 'NEET frequently tests diagram-based questions. We drill all NCERT Biology diagrams until students can reproduce them from memory.',
  },
  {
    point: 'Beyond NCERT (Physics & Chemistry)',
    detail: 'Physics and Chemistry require numerical practice beyond NCERT. Our DPPs cover H.C. Verma level for Physics and JD Lee level for Inorganic Chemistry.',
  },
  {
    point: 'PYQ Analysis',
    detail: 'Last 10 years of NEET papers are covered chapter-by-chapter. High-repeat chapters get extra DPP time.',
  },
];

export default function NEETPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-6 shadow-xs">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                Medical Entrance · NEET UG
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
                NEET UG <span className="text-blue-600">Preparation</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
                Comprehensive preparation for India&apos;s national medical entrance examination.
                Master Biology, Physics, and Chemistry with NCERT-first strategy, expert guidance, and
                NEET-pattern mock tests — at our Perumbakkam centre or online.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mb-8 text-sm">
                {[
                  { label: 'Starting Fee', value: '₹5,000/month' },
                  { label: 'Batch Size', value: 'Max 15 students' },
                  { label: 'Medium', value: 'English & Tamil' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-xs">
                    <p className="text-xs text-gray-500">{stat.label}</p>
                    <p className="font-bold text-gray-900">{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/register" className="btn bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/25 px-7 py-3.5 text-sm font-bold rounded-xl transition-colors inline-flex items-center gap-2">
                  Enrol Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 px-7 py-3.5 text-sm font-semibold rounded-xl shadow-xs transition-colors inline-flex items-center gap-2">
                  Free Counselling
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Exam Overview */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <div className="card p-8 mb-12 max-w-3xl mx-auto">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center shrink-0 shadow-lg">
                  <Stethoscope className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-1">NEET UG at a Glance</h2>
                  <p className="text-sm text-gray-500 mb-4">Conducted by: National Testing Agency (NTA)</p>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                    NEET UG is the single national entrance examination for admission to MBBS, BDS, AYUSH, nursing,
                    and all allied health programmes across India. It tests Class 11–12 concepts in Biology, Physics,
                    and Chemistry. Conducted once per year, it determines your college seat via MCC (All India Quota)
                    or state-level counselling (Tamil Nadu Medical Selection for TN students).
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {[
                      'Total marks: 720 (attempt 180 of 200)',
                      'Duration: 3 hours 20 minutes',
                      'Mode: Pen-and-paper (OMR sheet)',
                      'Marking: +4 correct, −1 wrong',
                      'Biology: 100 Q (attempt 90)',
                      'Physics + Chemistry: 50 Q each (attempt 45)',
                      'Conducted once per year',
                      'Age: 17+ years on 31 Dec of admission year',
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Question Pattern */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Detailed Question Pattern</h2>
            <p className="section-subtitle text-center mb-10">
              720 marks total. Each subject has Section A (compulsory) and Section B (attempt any 10 of 15).
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {questionPattern.map((sub) => (
                <div key={sub.subject} className={`rounded-2xl border p-5 ${sub.light}`}>
                  <div className={`w-10 h-10 rounded-xl ${sub.color} text-white flex items-center justify-center mb-3`}>
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-3">{sub.subject}</h3>
                  <div className="space-y-2 mb-4">
                    {sub.sections.map((s) => (
                      <div key={s.section} className="bg-white rounded-lg p-2.5 border border-white">
                        <p className="text-xs font-semibold text-gray-700">{s.section}</p>
                        <div className="flex gap-3 mt-1 text-xs text-gray-500">
                          <span>Total: {s.total}</span>
                          <span>Attempt: {s.attempt}</span>
                        </div>
                        <p className="text-xs text-gray-500">Marks: {s.marks}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <p className="text-sm font-bold text-gray-900">Total: {sub.totalQ} · {sub.totalMarks} marks</p>
                    <p className="text-xs text-gray-500 mt-1">{sub.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 card p-4 bg-amber-50 border-amber-200 max-w-2xl mx-auto">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800">
                  Exam pattern is subject to change. Always verify the latest pattern from the official NEET website at <a href="https://neet.nta.nic.in/" target="_blank" rel="noopener noreferrer" className="underline">neet.nta.nic.in</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* High-Weightage Chapters */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">High-Weightage Chapters</h2>
            <p className="section-subtitle text-center mb-10">
              These chapters appear in almost every NEET paper. GMA dedicates extra time and DPPs to all of them.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {importantChapters.map((sub) => (
                <div key={sub.subject} className="card p-6">
                  <h3 className={`font-display font-bold mb-4 ${sub.color}`}>{sub.subject}</h3>
                  <ul className="space-y-2">
                    {sub.chapters.map((ch) => (
                      <li key={ch} className="flex items-start gap-2 text-sm text-gray-600">
                        <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" /> {ch}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NCERT Strategy */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-3xl mx-auto">
            <h2 className="section-title text-center mb-3">Our NCERT-First Strategy</h2>
            <p className="section-subtitle text-center mb-10">
              NCERT is the backbone of NEET. 90%+ of NEET Biology questions come directly from NCERT lines.
              Here is how GMA teaches it.
            </p>
            <div className="space-y-4">
              {ncertStrategy.map((item, i) => (
                <div key={i} className="card p-5 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-black text-sm flex items-center justify-center shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.point}</h3>
                    <p className="text-sm text-gray-600">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Batches */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Our NEET Batches</h2>
            <p className="section-subtitle text-center mb-10">
              Choose the batch that fits your class and goals. All batches run from our Perumbakkam centre.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {batches.map((batch) => (
                <div key={batch.name} className={`rounded-2xl border-2 p-6 ${batch.color}`}>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${batch.badge}`}>{batch.name}</span>
                  <dl className="mt-4 space-y-2 text-sm">
                    {[
                      { label: 'Eligibility', value: batch.eligibility },
                      { label: 'Duration', value: batch.duration },
                      { label: 'Format', value: batch.format },
                      { label: 'Frequency', value: batch.frequency },
                      { label: 'Fee', value: batch.fee },
                    ].map((item) => (
                      <div key={item.label} className="flex gap-2">
                        <dt className="text-gray-500 w-24 shrink-0">{item.label}</dt>
                        <dd className="font-semibold text-gray-900">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link href="/contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
                    Enquire about this batch <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-2xl mb-8 text-center">What GMA Offers for NEET</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: BookOpen, title: 'Complete Courses', desc: 'Biology, Physics & Chemistry — NCERT + beyond, chapter by chapter.' },
                { icon: ClipboardCheck, title: 'NEET Mock Tests', desc: '3-hour 20-min full simulations with OMR-pattern scoring.' },
                { icon: FileText, title: 'Study Material', desc: 'Chapter notes, diagrams, NCERT summaries, PYQ analysis.' },
                { icon: BarChart3, title: 'Performance Analytics', desc: 'Track accuracy, speed, and topic mastery across all subjects.' },
                { icon: Users, title: 'Doubt Sessions', desc: 'Regular 1:1 doubt-clearing with subject experts.' },
                { icon: Zap, title: 'PYQ Focus', desc: 'Last 10 years of NEET previous year questions, chapter-wise.' },
                { icon: Stethoscope, title: 'Medical Guidance', desc: 'MBBS college counselling guidance via MCC and TN Medical Selection.' },
                { icon: BookOpen, title: 'Biology Diagram Bank', desc: '200+ NCERT Biology diagrams drilled for exam readiness.' },
              ].map((f, i) => (
                <div key={i} className="card-hover p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                    <f.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-brand-600">
          <div className="container-wide text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-3">Start Your MBBS Journey</h2>
            <p className="text-blue-100/80 mb-6 max-w-lg mx-auto">
              Call us at <a href="tel:+919150001234" className="text-white font-bold hover:underline">+91 91500 01234</a> to book a free demo class or fill the enquiry form.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/register" className="inline-flex items-center gap-2 bg-white text-brand-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 shadow-xl">
                Enrol Now <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:+919150001234" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10">
                <Phone className="w-4 h-4" /> Call Us
              </a>
              <Link href="/neet-pg" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10">
                NEET PG Info
              </Link>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-gray-50 py-6">
          <div className="container-wide">
            <p className="text-xs text-gray-400 text-center max-w-3xl mx-auto">
              NEET examination pattern, syllabus, and eligibility are subject to change. Always verify the latest information from the official NEET website (<a href="https://neet.nta.nic.in/" target="_blank" rel="noopener noreferrer" className="underline">neet.nta.nic.in</a>).
              Global Minds Academy is an independent preparation platform and is not affiliated with NTA or any medical council.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
