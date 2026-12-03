import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  FileText, Download, BookOpen, Sigma, FlaskConical, LayoutGrid,
  ExternalLink, ArrowRight, Globe, ClipboardCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free Resources ÔÇö Notes, Worksheets, Formula Sheets, PYQ & Official Links',
  description:
    'Download free study materials ÔÇö class notes, worksheets, formula sheets, previous year papers, and curated official resource links for CBSE, ICSE, and IGCSE students.',
};

/* ÔöÇÔöÇ Resource categories ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ */
const categories = [
  { icon: FileText,      label: 'Notes',          color: 'bg-blue-100 text-blue-700',     desc: 'Chapter-wise notes for quick revision.' },
  { icon: LayoutGrid,    label: 'Worksheets',      color: 'bg-emerald-100 text-emerald-700',desc: 'Practice worksheets with graded difficulty.' },
  { icon: Sigma,         label: 'Formula Sheets',  color: 'bg-violet-100 text-violet-700', desc: 'Concise formula cards for Maths, Physics, Chemistry.' },
  { icon: FlaskConical,  label: 'Practice Sets',   color: 'bg-amber-100 text-amber-700',   desc: 'Topic-wise question sets with answers.' },
];

/* ÔöÇÔöÇ Formula bank ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ */
const formulaBankSubjects = [
  {
    subject: 'Physics',
    color: 'bg-violet-600',
    chapters: [
      { ch: 'Kinematics', formulas: ['v = u + at', 's = ut + ┬¢at┬▓', 'v┬▓ = u┬▓ + 2as'] },
      { ch: 'Laws of Motion', formulas: ['F = ma', 'Impulse J = F╬öt', 'f = ╬╝N'] },
      { ch: 'Work & Energy', formulas: ['W = F┬Àd┬Àcos╬©', 'KE = ┬¢mv┬▓', 'PE = mgh'] },
      { ch: 'Thermodynamics', formulas: ['╬öQ = ╬öU + W', 'PV = nRT', '╬À = 1 ÔÇô TÔéé/TÔéü'] },
      { ch: 'Electrostatics', formulas: ['F = kqÔéüqÔéé/r┬▓', 'E = F/q', 'V = kq/r'] },
      { ch: 'Optics', formulas: ['1/f = 1/v ÔÇô 1/u', 'n = c/v', 'P = 1/f(m)'] },
    ],
  },
  {
    subject: 'Chemistry',
    color: 'bg-orange-500',
    chapters: [
      { ch: 'Mole Concept', formulas: ['n = m/M', 'N = n ├ù NÔéÉ', 'Molarity = n/V(L)'] },
      { ch: 'Thermodynamics', formulas: ['╬öG = ╬öH ÔÇô T╬öS', 'q = mc╬öT', '╬öH = ╬öU + ╬önRT'] },
      { ch: 'Electrochemistry', formulas: ['E┬░cell = E┬░cathode ÔÇô E┬░anode', '╬öG = ÔÇônFE', 'Q = It'] },
      { ch: 'Kinetics', formulas: ['Rate = k[A]├í┬Á┬É[B]Ôü┐', 't┬¢ = 0.693/k', 'k = Ae^(ÔÇôEa/RT)'] },
    ],
  },
  {
    subject: 'Mathematics',
    color: 'bg-blue-600',
    chapters: [
      { ch: 'Quadratic', formulas: ['x = (ÔÇôb ┬▒ ÔêÜ(b┬▓ÔÇô4ac)) / 2a', '╬▒+╬▓ = ÔÇôb/a', '╬▒╬▓ = c/a'] },
      { ch: 'Trigonometry', formulas: ['sin┬▓╬© + cos┬▓╬© = 1', 'sin(A+B) = sinA┬ÀcosB + cosA┬ÀsinB', 'tan(A+B) = (tanA+tanB)/(1ÔÇôtanA┬ÀtanB)'] },
      { ch: 'Differentiation', formulas: ['d/dx(xÔü┐) = nxÔü┐Ôü╗┬╣', 'd/dx(sinx) = cosx', 'Chain rule: dy/dx = dy/du ┬À du/dx'] },
      { ch: 'Integration', formulas: ['Ôê½xÔü┐dx = xÔü┐Ôü║┬╣/(n+1) + C', 'Ôê½sinx dx = ÔÇôcosx + C', 'Ôê½e╦údx = e╦ú + C'] },
    ],
  },
];

/* ÔöÇÔöÇ Official links ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ */
const officialLinks = [
  { label: 'NCERT Textbooks (Free PDF)', url: 'https://ncert.nic.in/textbook.php', source: 'ncert.nic.in', color: 'bg-blue-600' },
  { label: 'NCERT Exemplar Problems', url: 'https://ncert.nic.in/exemplar-problems.php', source: 'ncert.nic.in', color: 'bg-blue-500' },
  { label: 'DIKSHA Digital Textbooks', url: 'https://diksha.gov.in/', source: 'diksha.gov.in', color: 'bg-emerald-600' },
  { label: 'CBSE Sample Papers', url: 'https://cbseacademic.nic.in/SQP.html', source: 'cbseacademic.nic.in', color: 'bg-orange-500' },
  { label: 'Cambridge IGCSE Resources', url: 'https://www.cambridgeinternational.org/', source: 'cambridgeinternational.org', color: 'bg-amber-500' },
  { label: 'NTA Abhyas (Free Mocks)', url: 'https://abhyas.nta.ac.in/', source: 'abhyas.nta.ac.in', color: 'bg-violet-600' },
  { label: 'JEE Previous Papers', url: 'https://jeemain.nta.nic.in/', source: 'jeemain.nta.nic.in', color: 'bg-indigo-600' },
  { label: 'NEET Previous Papers', url: 'https://neet.nta.nic.in/', source: 'neet.nta.nic.in', color: 'bg-blue-600' },
];

/* ÔöÇÔöÇ PYQ section ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ */
const pyqExams = [
  { name: 'JEE Main PYQs', years: '2017ÔÇô2025', url: 'https://jeemain.nta.nic.in/', color: 'bg-violet-600' },
  { name: 'JEE Advanced PYQs', years: '2007ÔÇô2024', url: 'https://jeeadv.ac.in/', color: 'bg-blue-600' },
  { name: 'NEET UG PYQs', years: '2013ÔÇô2024', url: 'https://neet.nta.nic.in/', color: 'bg-emerald-600' },
  { name: 'CBSE Class 10 Papers', years: '2018ÔÇô2025', url: 'https://cbseacademic.nic.in/SQP.html', color: 'bg-orange-500' },
  { name: 'CBSE Class 12 Papers', years: '2018ÔÇô2025', url: 'https://cbseacademic.nic.in/SQP.html', color: 'bg-red-600' },
  { name: 'IGCSE Papers', years: '2017ÔÇô2024', url: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/', color: 'bg-amber-500' },
];

export default function FreeResourcesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero ÔÇö Premium Light Theme */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="container-wide relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-5 shadow-xs">
              <Download className="w-4 h-4 text-blue-600" />
              100% Free ┬À Open Academic Resources
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-5 tracking-tight">
              Free Learning <span className="text-blue-600">Resources</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
              Notes, worksheets, formula sheets, previous year papers, and curated
              official links ÔÇö all free for CBSE, ICSE, IB, and IGCSE students.
            </p>
          </div>
        </section>

        {/* Quick navigation */}
        <section className="bg-white border-b border-gray-100">
          <div className="container-wide py-4">
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { label: 'Study Materials', href: '#study-materials', icon: FileText },
                { label: 'Formula Bank', href: '#formula-bank', icon: Sigma },
                { label: 'Previous Year Papers', href: '#pyq', icon: ClipboardCheck },
                { label: 'Official Links', href: '#official-links', icon: Globe },
              ].map((tab) => (
                <a key={tab.label} href={tab.href}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 transition-all">
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Study Materials */}
        <section className="section-padding bg-gray-50" id="study-materials">
          <div className="container-wide">
            <h2 className="section-title mb-3">Study Materials</h2>
            <p className="text-gray-500 mb-10">Download notes, worksheets, and practice sets for Classes 6ÔÇô12.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {categories.map((cat) => (
                <div key={cat.label} className="bg-white rounded-2xl border border-gray-100 p-6 text-center hover:shadow-md hover:border-blue-400 transition-all">
                  <div className={`w-14 h-14 rounded-2xl ${cat.color} flex items-center justify-center mx-auto mb-4`}>
                    <cat.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{cat.label}</h3>
                  <p className="text-sm text-gray-500">{cat.desc}</p>
                </div>
              ))}
            </div>

            {/* Published database resources */}
            <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
              <BookOpen className="w-12 h-12 text-blue-600/30 mx-auto mb-4" />
              <h3 className="font-display font-bold text-gray-900 mb-2">More Study Resources</h3>
              <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
                Browse the formula bank below or explore currently published courses.
                Additional downloadable resources will appear here when available.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/courses" className="btn-secondary text-sm">Browse Courses</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Formula Bank */}
        <section className="section-padding bg-white" id="formula-bank">
          <div className="container-wide">
            <h2 className="section-title mb-3">Formula Bank</h2>
            <p className="text-gray-500 mb-10">
              Key formulas for Physics, Chemistry, and Mathematics ÔÇö Class 11ÔÇô12 and JEE/NEET level.
              Academy-authored content aligned to NCERT.
            </p>

            <div className="space-y-8">
              {formulaBankSubjects.map((sub) => (
                <div key={sub.subject} className="bg-gray-50 rounded-3xl border border-gray-100 overflow-hidden">
                  <div className={`${sub.color} px-6 py-4`}>
                    <h3 className="font-display font-bold text-white text-lg">{sub.subject} Formulas</h3>
                  </div>
                  <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sub.chapters.map((ch) => (
                      <div key={ch.ch} className="bg-white rounded-xl border border-gray-100 p-4">
                        <p className="font-semibold text-gray-900 text-sm mb-3">{ch.ch}</p>
                        <ul className="space-y-1.5">
                          {ch.formulas.map((f) => (
                            <li key={f} className="font-mono text-xs text-gray-700 bg-gray-50 rounded-lg px-3 py-1.5 leading-relaxed">
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-6 text-center">
              Formulas are academy-authored and aligned to NCERT. Always verify from your official textbook.
            </p>
          </div>
        </section>

        {/* Previous Year Papers */}
        <section className="section-padding bg-gray-50" id="pyq">
          <div className="container-wide">
            <h2 className="section-title mb-3">Previous Year Papers</h2>
            <p className="text-gray-500 mb-10">
              Access question papers from official sources. All links go directly to official government/NTA portals.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
              {pyqExams.map((exam) => (
                <a key={exam.name} href={exam.url} target="_blank" rel="noopener noreferrer"
                  className="bg-white rounded-2xl border border-gray-100 p-5 hover:border-blue-400 hover:shadow-md transition-all group flex items-center justify-between">
                  <div>
                    <div className={`w-2 h-2 rounded-full ${exam.color} mb-2`} />
                    <h3 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">{exam.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{exam.years}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-blue-600 shrink-0 transition-colors" />
                </a>
              ))}
            </div>

            <div className="text-center">
              <Link href="/previous-year-papers" className="btn-primary bg-blue-600 hover:bg-blue-700 inline-flex items-center gap-2">
                Full PYQ Guide <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Official Links */}
        <section className="section-padding bg-white" id="official-links">
          <div className="container-wide">
            <h2 className="section-title mb-3">Official Resource Links</h2>
            <p className="text-gray-500 mb-10">
              Direct links to official educational portals ÔÇö NCERT, DIKSHA, CBSE, IBO, Cambridge, and NTA.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {officialLinks.map((r) => (
                <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer"
                  className="bg-gray-50 border border-gray-100 rounded-2xl p-4 hover:border-blue-400 hover:shadow-sm transition-all group">
                  <div className={`w-8 h-8 rounded-lg ${r.color} flex items-center justify-center mb-3`}>
                    <Globe className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-xs mb-1 group-hover:text-blue-600 transition-colors leading-snug">
                    {r.label}
                  </h3>
                  <p className="text-[10px] text-gray-400 truncate">{r.source}</p>
                </a>
              ))}
            </div>

            <div className="text-center">
              <Link href="/official-resources" className="btn-secondary inline-flex items-center gap-2">
                View All Official Resources <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-blue-50">
          <div className="container-wide text-center">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">
              Want Access to All Premium Resources?
            </h2>
            <p className="text-gray-500 mb-6 max-w-lg mx-auto">
              Enrol in a course to unlock chapter-wise notes, video lessons, DPPs, and unlimited mock tests.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/courses" className="btn-primary bg-blue-600 hover:bg-blue-700">Browse Courses</Link>
              <Link href="/practice" className="btn-secondary">Practice Hub</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
