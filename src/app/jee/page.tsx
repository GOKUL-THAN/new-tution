import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  ArrowRight, Target, BookOpen, GraduationCap, CheckCircle2,
  Atom, Clock, FileText, BarChart3, ClipboardCheck, Users, Zap, Phone,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'JEE Preparation — Main & Advanced | Global Minds Academy',
  description:
    'Comprehensive JEE Main & Advanced preparation at Global Minds Academy, Perumbakkam Chennai. Full syllabus, chapter-wise DPPs, mock tests, small batches. Classes 11–12 & Dropper batches from ₹5,000/month.',
};

const syllabus = [
  {
    subject: 'Physics',
    color: 'from-blue-500 to-indigo-600',
    class11: [
      'Kinematics & Vectors',
      'Laws of Motion',
      'Work, Energy & Power',
      'Rotational Motion',
      'Gravitation',
      'Fluid Mechanics',
      'Thermal Properties of Matter',
      'Kinetic Theory of Gases (KTG)',
      'Thermodynamics',
      'Oscillations & Waves',
    ],
    class12: [
      'Electrostatics',
      'Current Electricity',
      'Moving Charges & Magnetism',
      'Magnetism & Matter',
      'Electromagnetic Induction (EMI)',
      'Alternating Current (AC)',
      'Electromagnetic Waves',
      'Ray Optics & Wave Optics',
      'Dual Nature of Radiation',
      'Atoms, Nuclei & Modern Physics',
    ],
  },
  {
    subject: 'Chemistry',
    color: 'from-emerald-500 to-cyan-600',
    class11: [
      'Some Basic Concepts of Chemistry (Mole Concept)',
      'Atomic Structure',
      'Chemical Bonding & Molecular Structure',
      'States of Matter (Gases & Liquids)',
      'Thermodynamics',
      'Equilibrium (Chemical & Ionic)',
      'Redox Reactions',
      'Hydrogen & s-Block Elements',
      'p-Block Elements (Group 13–14)',
      'Basic Organic Chemistry (GOC)',
    ],
    class12: [
      'Solutions',
      'Electrochemistry',
      'Chemical Kinetics',
      'Surface Chemistry',
      'd & f-Block Elements',
      'Coordination Compounds',
      'Haloalkanes & Haloarenes',
      'Alcohols, Phenols & Ethers',
      'Aldehydes, Ketones & Carboxylic Acids',
      'Amines, Biomolecules & Polymers',
    ],
  },
  {
    subject: 'Mathematics',
    color: 'from-violet-500 to-purple-600',
    class11: [
      'Sets, Relations & Functions',
      'Trigonometric Functions',
      'Complex Numbers & Quadratic Equations',
      'Linear Inequalities & Permutations',
      'Binomial Theorem',
      'Sequences & Series (AP/GP/HP)',
      'Straight Lines & Conic Sections',
      'Limits & Derivatives (Introduction to Calculus)',
      'Mathematical Reasoning',
      'Statistics & Probability (Basic)',
    ],
    class12: [
      'Relations & Functions (Advanced)',
      'Inverse Trigonometric Functions',
      'Matrices & Determinants',
      'Continuity & Differentiability',
      'Application of Derivatives',
      'Integrals (Definite & Indefinite)',
      'Application of Integrals (Area)',
      'Differential Equations',
      'Vectors & Three-Dimensional Geometry',
      'Probability (Advanced)',
    ],
  },
];

const batches = [
  {
    name: 'Foundation Year 1 (Class 11)',
    eligibility: 'Students entering Class 11',
    duration: '12 months (June – May)',
    format: 'Offline (Perumbakkam) + Online recordings',
    frequency: '5 days/week · 2 hrs/day',
    fee: '₹5,000/month',
    color: 'bg-blue-50 border-blue-300',
    badge: 'bg-blue-100 text-blue-800',
  },
  {
    name: 'Foundation Year 2 (Class 12)',
    eligibility: 'Students in Class 12 (continuing or new)',
    duration: '12 months (June – May)',
    format: 'Offline (Perumbakkam) + Online recordings',
    frequency: '5 days/week · 2.5 hrs/day',
    fee: '₹5,500/month',
    color: 'bg-violet-50 border-violet-300',
    badge: 'bg-violet-100 text-violet-800',
  },
  {
    name: 'Two-Year Integrated (Class 11 + 12)',
    eligibility: 'Students entering Class 11 (early enrolment)',
    duration: '24 months',
    format: 'Offline + Online',
    frequency: '5 days/week',
    fee: '₹4,800/month (bundled)',
    color: 'bg-emerald-50 border-emerald-300',
    badge: 'bg-emerald-100 text-emerald-800',
  },
  {
    name: 'Dropper Batch',
    eligibility: 'Class 12 passouts appearing for JEE again',
    duration: '10 months (Aug – May)',
    format: 'Offline (Perumbakkam) · Intensive',
    frequency: '6 days/week · 3 hrs/day',
    fee: '₹6,000/month',
    color: 'bg-rose-50 border-rose-300',
    badge: 'bg-rose-100 text-rose-800',
  },
];

const methodology = [
  {
    step: '1',
    title: 'Concept Class',
    desc: 'Each chapter starts with a structured concept class — theory explained from first principles, not just formulas.',
    color: 'bg-blue-600',
  },
  {
    step: '2',
    title: 'Daily Practice Problems (DPP)',
    desc: 'Every session ends with 10–15 targeted DPP questions covering the day\'s concept at three difficulty levels.',
    color: 'bg-violet-600',
  },
  {
    step: '3',
    title: 'Weekly Chapter Test',
    desc: 'Full chapter tests every Saturday — JEE-pattern questions, timed, auto-scored on the GMA platform.',
    color: 'bg-emerald-600',
  },
  {
    step: '4',
    title: 'Error Analysis Session',
    desc: 'Each test is followed by an error analysis session — teachers review every wrong answer and common traps.',
    color: 'bg-amber-600',
  },
  {
    step: '5',
    title: 'Full Mock Tests + Rank Prediction',
    desc: 'Monthly full-length JEE Main pattern mocks with All India Rank estimation and performance analytics.',
    color: 'bg-rose-600',
  },
];

export default function JEEPage() {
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
                <Atom className="w-4 h-4 text-blue-600" />
                Engineering Entrance · JEE Main &amp; Advanced
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
                JEE Main &amp; <span className="text-blue-600">Advanced Preparation</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
                Structured preparation for India&apos;s most competitive engineering entrance examinations.
                Master Physics, Chemistry, and Mathematics with expert-designed courses, chapter-wise DPPs,
                and mock tests — at our Perumbakkam centre or online.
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

        {/* JEE Main vs Advanced */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">JEE Main vs JEE Advanced</h2>
            <p className="section-subtitle text-center mb-10">Two separate exams — one pathway to India&apos;s top engineering colleges.</p>
            <div className="grid lg:grid-cols-2 gap-8">
              {[
                {
                  title: 'JEE Main',
                  authority: 'National Testing Agency (NTA)',
                  desc: 'Gateway to NITs, IIITs, and other centrally funded technical institutions. Tests Class 11–12 concepts in PCM.',
                  features: [
                    'Computer-based exam (CBT)',
                    'Two sessions per year (Jan & Apr)',
                    'MCQ + Numerical value questions',
                    'Paper 1: 300 marks, 90 questions (75 to attempt)',
                    'Qualifying score for JEE Advanced',
                    'Admission to 31 NITs, 26 IIITs, and GFTIs',
                  ],
                  color: 'from-blue-600 to-indigo-600',
                  link: '/jee-main',
                },
                {
                  title: 'JEE Advanced',
                  authority: 'Conducting IIT (rotates annually)',
                  desc: 'The IIT entrance — only JEE Main qualifiers (top ~2.5 lakh) are eligible. Tests deep conceptual understanding and multi-step problem-solving.',
                  features: [
                    'Two mandatory papers (Paper 1 & 2)',
                    'MCQ (single & multi-correct), Integer, Matching types',
                    'Partial marking for multi-correct questions',
                    'Requires JEE Main qualification',
                    'Entry to 23 IITs across India',
                    'JoSAA counselling for seat allotment',
                  ],
                  color: 'from-violet-600 to-purple-600',
                  link: '/jee-advanced',
                },
              ].map((exam) => (
                <div key={exam.title} className="card p-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exam.color} flex items-center justify-center mb-5 shadow-lg`}>
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-gray-900 mb-1">{exam.title}</h2>
                  <p className="text-sm text-gray-500 mb-3">Conducted by: {exam.authority}</p>
                  <p className="text-gray-600 mb-5 leading-relaxed text-sm">{exam.desc}</p>
                  <ul className="space-y-2 mb-5">
                    {exam.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={exam.link} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
                    Detailed {exam.title} Guide <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Syllabus */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Chapter-Wise Syllabus</h2>
            <p className="section-subtitle text-center mb-10">
              JEE syllabus spans Class 11 and Class 12 for all three subjects. <br className="hidden sm:block" />
              Every chapter listed here is covered systematically in our batches.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {syllabus.map((sub) => (
                <div key={sub.subject} className="card overflow-hidden">
                  <div className={`bg-gradient-to-r ${sub.color} px-5 py-4`}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-display font-bold text-white text-lg">{sub.subject}</h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Class 11</p>
                    <ul className="space-y-1 mb-4">
                      {sub.class11.map((ch) => (
                        <li key={ch} className="flex items-center gap-2 text-xs text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" /> {ch}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Class 12</p>
                    <ul className="space-y-1">
                      {sub.class12.map((ch) => (
                        <li key={ch} className="flex items-center gap-2 text-xs text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" /> {ch}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GMA Batches */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Our JEE Batches</h2>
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

        {/* Methodology */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Our 5-Step Preparation Approach</h2>
            <p className="section-subtitle text-center mb-10">
              Every GMA JEE student follows this structured cycle — repeated for each chapter throughout the year.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {methodology.map((m) => (
                <div key={m.step} className="card p-5 text-center">
                  <div className={`w-10 h-10 rounded-full ${m.color} text-white font-black text-lg flex items-center justify-center mx-auto mb-3`}>
                    {m.step}
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-sm mb-2">{m.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-2xl mb-8 text-center">What GMA Offers for JEE</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { icon: BookOpen, title: 'Complete Courses', desc: 'Physics, Chemistry & Maths for Class 11–12. NCERT + beyond.' },
                { icon: ClipboardCheck, title: 'Mock Tests', desc: 'Full-length & sectional JEE-pattern tests with detailed solutions.' },
                { icon: FileText, title: 'Study Material', desc: 'Formula sheets, chapter notes, and worked examples for every topic.' },
                { icon: BarChart3, title: 'Analytics', desc: 'Score trends, accuracy by subject, and weak chapter identification.' },
                { icon: Users, title: 'Doubt Sessions', desc: 'Dedicated 1:1 doubt-clearing slots, 6 days a week.' },
                { icon: Zap, title: 'Chapter Tests', desc: 'Weekly chapter tests to reinforce concepts and build speed.' },
                { icon: Clock, title: 'Flexible Timing', desc: 'Morning, afternoon, and evening batches to suit school schedules.' },
                { icon: GraduationCap, title: 'Board + JEE', desc: 'Class 12 board exam preparation covered alongside JEE prep.' },
              ].map((f, i) => (
                <div key={i} className="card-hover p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center mx-auto mb-4">
                    <f.icon className="w-6 h-6 text-brand-600" />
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
            <h2 className="text-3xl font-display font-bold text-white mb-3">Start Your IIT / NIT Journey</h2>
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
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-gray-50 py-6">
          <div className="container-wide">
            <p className="text-xs text-gray-400 text-center max-w-3xl mx-auto">
              Examination dates, patterns, and eligibility criteria change annually. Always verify the latest information from the official JEE Main (<a href="https://jeemain.nta.nic.in/" target="_blank" rel="noopener noreferrer" className="underline">jeemain.nta.nic.in</a>) and JEE Advanced (<a href="https://jeeadv.ac.in/" target="_blank" rel="noopener noreferrer" className="underline">jeeadv.ac.in</a>) websites.
              Global Minds Academy is an independent preparation platform and is not affiliated with NTA, any IIT, or JoSAA.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
