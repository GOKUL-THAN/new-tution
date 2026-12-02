import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight, ExternalLink, GraduationCap, AlertCircle, CheckCircle2, BookOpen, FileText, BarChart3, ClipboardCheck, Phone } from 'lucide-react';
import EmptyState from '@/components/ui/EmptyState';

interface ExamDetail {
  id: string; name: string; shortName: string; slug: string; category: string;
  conductingAuth: string | null; officialWebsite: string | null; description: string | null;
  eligibility: string | null; examPattern: string | null; syllabus: string | null;
  applicationOpen: string | null; applicationClose: string | null; examDate: string | null;
  resultDate: string | null; academicYear: string | null; status: string; feeInfo: string | null;
  prepRoadmap: string | null;
}

interface PageProps { params: Promise<{ examSlug: string }>; }

async function getExam(slug: string): Promise<ExamDetail | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/exams/${slug}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
  } catch { return null; }
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return 'TBA — verify from official website';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

const CATEGORY_LABEL: Record<string, string> = {
  ENGINEERING: 'Engineering Entrance', MEDICAL: 'Medical Entrance',
  UNIVERSITY: 'University Entrance', PROFESSIONAL: 'Professional Entrance', OLYMPIAD: 'Olympiad',
};

const CATEGORY_COLOR: Record<string, string> = {
  ENGINEERING: 'from-blue-600 to-indigo-700', MEDICAL: 'from-emerald-600 to-teal-700',
  UNIVERSITY: 'from-violet-600 to-purple-700', PROFESSIONAL: 'from-slate-700 to-gray-800', OLYMPIAD: 'from-amber-500 to-orange-600',
};

const GMA_OFFERINGS: Record<string, { offer: string[]; subjects: string[] }> = {
  ENGINEERING: {
    offer: ['Complete Physics, Chemistry & Mathematics courses (JEE-level)', 'Chapter-wise DPPs after every class', 'Weekly chapter tests in JEE pattern', 'Full-length mock exams with All India Rank prediction', 'Previous year papers (10 years) with detailed solutions', 'Error analysis sessions after every test', 'Small batches — maximum 15 students'],
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  MEDICAL: {
    offer: ['Complete Biology, Physics & Chemistry courses (NEET-level)', 'NCERT-first strategy — word-by-word revision', 'Biology diagram bank (200+ NCERT diagrams)', 'Chapter-wise DPPs and PYQ analysis', 'Full-length NEET pattern mock tests (3h 20m)', 'Previous year papers (10 years) with solutions', 'Small batches — maximum 15 students'],
    subjects: ['Biology (Botany + Zoology)', 'Physics', 'Chemistry'],
  },
  UNIVERSITY: {
    offer: ['Domain-subject coaching for selected university courses', 'General Test aptitude preparation (Reasoning, Quantitative, GK)', 'English Language and comprehension skills', 'Mock tests in exam pattern', 'Previous year papers and analysis', 'Application and eligibility guidance'],
    subjects: ['Domain Subject', 'General Test (Aptitude)', 'English Language'],
  },
  PROFESSIONAL: {
    offer: ['Subject-specific coaching for the examination', 'Aptitude and reasoning preparation', 'English language and comprehension skills', 'Mock tests timed to exam duration', 'Previous year papers with detailed solutions', 'Application and eligibility guidance'],
    subjects: ['General Aptitude', 'Subject-Specific Sections', 'English Language'],
  },
  OLYMPIAD: {
    offer: ['Advanced problem-solving beyond school syllabus', 'Mock Olympiad tests in exam format', 'Topic-wise worksheets and worked examples', 'Weakness analysis and targeted practice', 'Previous year Olympiad papers'],
    subjects: ['Advanced Mathematics', 'Science (Physics / Chemistry / Biology)', 'Reasoning & Aptitude'],
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { examSlug } = await params;
  const exam = await getExam(examSlug);
  if (!exam) return { title: 'Exam Not Found' };
  return {
    title: `${exam.name} Preparation — ${CATEGORY_LABEL[exam.category] ?? exam.category} | Global Minds Academy`,
    description: exam.description?.slice(0, 155) || `Prepare for ${exam.name} with expert-designed courses and practice tests at Global Minds Academy, Perumbakkam Chennai.`,
  };
}

export default async function ExamDetailPage({ params }: PageProps) {
  const { examSlug } = await params;
  const exam = await getExam(examSlug);

  if (!exam) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen">
          <div className="container-wide">
            <EmptyState icon={GraduationCap} title="Exam Not Found" description="The examination you are looking for is not yet in our catalogue." actionLabel="View All Entrance Exams" actionHref="/entrance-exams" />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const gradient = CATEGORY_COLOR[exam.category] ?? 'from-blue-600 to-indigo-700';
  const offering = GMA_OFFERINGS[exam.category] ?? GMA_OFFERINGS['PROFESSIONAL'];

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className={`bg-gradient-to-b ${gradient} pt-32 pb-16 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
          <div className="container-wide relative z-10 max-w-4xl">
            <Link href="/entrance-exams" className="inline-flex items-center gap-1 text-white/70 text-sm mb-6 hover:text-white font-medium transition-colors">
              &#8592; All Entrance Exams
            </Link>
            <div className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-4">{CATEGORY_LABEL[exam.category] ?? exam.category}</div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white mb-3 tracking-tight">{exam.name}</h1>
            {exam.conductingAuth && (
              <p className="text-white/70 text-sm mb-4 font-medium">Conducted by: <span className="text-white font-semibold">{exam.conductingAuth}</span></p>
            )}
            {exam.description && (
              <p className="text-white/80 text-base mb-8 max-w-2xl leading-relaxed">{exam.description}</p>
            )}
            <div className="flex flex-wrap gap-4">
              <Link href="/register" className="inline-flex items-center gap-2 bg-white text-slate-900 px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-gray-50 shadow-lg">
                Start Preparation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10">
                Free Counselling
              </Link>
              {exam.officialWebsite && (
                <a href={exam.officialWebsite} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-white/10">
                  Official Website <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide max-w-4xl">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Key Dates */}
              <div className="card p-6">
                <h2 className="text-lg font-display font-bold text-gray-900 mb-5">Key Dates</h2>
                <div className="space-y-3">
                  {[
                    { label: 'Application Opens', value: formatDate(exam.applicationOpen) },
                    { label: 'Application Closes', value: formatDate(exam.applicationClose) },
                    { label: 'Exam Date', value: formatDate(exam.examDate) },
                    { label: 'Result Date', value: formatDate(exam.resultDate) },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-start py-2 border-b border-gray-50 last:border-0 gap-2">
                      <span className="text-sm text-gray-500 shrink-0">{label}</span>
                      <span className="text-sm font-medium text-gray-800 text-right">{value}</span>
                    </div>
                  ))}
                  {exam.academicYear && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-gray-500">Academic Year</span>
                      <span className="text-sm font-medium text-gray-800">{exam.academicYear}</span>
                    </div>
                  )}
                </div>
                <div className="mt-4 p-3 bg-amber-50 rounded-xl">
                  <p className="text-xs text-amber-700">Dates are indicative — always verify from the official website before applying.</p>
                </div>
              </div>

              {/* Quick Info */}
              <div className="card p-6">
                <h2 className="text-lg font-display font-bold text-gray-900 mb-5">Quick Info</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-50">
                    <span className="text-sm text-gray-500">Category</span>
                    <span className="text-sm font-medium text-gray-800">{CATEGORY_LABEL[exam.category] ?? exam.category}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-50">
                    <span className="text-sm text-gray-500">Status</span>
                    <span className="text-sm font-medium text-gray-800">{exam.status.replace(/_/g, ' ')}</span>
                  </div>
                  {exam.feeInfo && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-50">
                      <span className="text-sm text-gray-500">Application Fee</span>
                      <span className="text-sm font-medium text-gray-800">{exam.feeInfo}</span>
                    </div>
                  )}
                  {exam.conductingAuth && (
                    <div className="flex justify-between items-start py-2">
                      <span className="text-sm text-gray-500 shrink-0">Conducting Body</span>
                      <span className="text-sm font-medium text-gray-800 text-right max-w-[60%]">{exam.conductingAuth}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Eligibility */}
            {exam.eligibility && (
              <div className="card p-6 mb-8">
                <h2 className="text-lg font-display font-bold text-gray-900 mb-4">Eligibility</h2>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{exam.eligibility}</p>
              </div>
            )}

            {/* Exam Pattern */}
            {exam.examPattern && (
              <div className="card p-6 mb-8">
                <h2 className="text-lg font-display font-bold text-gray-900 mb-4">Exam Pattern</h2>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{exam.examPattern}</p>
              </div>
            )}
          </div>
        </section>

        {/* GMA Preparation Offering */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-4xl">
            <h2 className="section-title mb-3">How GMA Prepares You for {exam.shortName}</h2>
            <p className="section-subtitle mb-10">Everything included in your {exam.name} preparation at Global Minds Academy, Perumbakkam Chennai.</p>

            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {/* Subjects covered */}
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-brand-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900">Subjects Covered</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {offering.subjects.map((s) => (
                    <span key={s} className="px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">{s}</span>
                  ))}
                </div>
              </div>

              {/* Batch info */}
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900">Batch Info</h3>
                </div>
                <dl className="space-y-2 text-sm">
                  {[
                    { label: 'Batch size', value: 'Max 15 students' },
                    { label: 'Medium', value: 'English & Tamil' },
                    { label: 'Format', value: 'Offline (Perumbakkam) + Online' },
                    { label: 'Doubt sessions', value: '1:1 available, 6 days/week' },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-2">
                      <dt className="text-gray-500 w-28 shrink-0">{item.label}</dt>
                      <dd className="font-semibold text-gray-900">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* What's included */}
            <div className="grid sm:grid-cols-2 gap-4">
              {offering.offer.map((item) => (
                <div key={item} className="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-4 shadow-xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Offer strip */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-4xl">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { icon: BookOpen, title: 'Complete Courses', desc: 'All subjects covered chapter by chapter' },
                { icon: ClipboardCheck, title: 'Mock Tests', desc: 'Full-length exam-pattern tests with scoring' },
                { icon: FileText, title: 'Study Material', desc: 'Notes, formula sheets, PYQs with solutions' },
                { icon: BarChart3, title: 'Analytics', desc: 'Score trends, accuracy, and weak chapter tracking' },
              ].map((f, i) => (
                <div key={i} className="card-hover p-5 text-center">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center mx-auto mb-3">
                    <f.icon className="w-5 h-5 text-brand-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{f.title}</h3>
                  <p className="text-xs text-gray-500">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-brand-600">
          <div className="container-wide max-w-4xl text-center">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">Start {exam.shortName} Preparation at GMA</h2>
            <p className="text-blue-100/80 mb-6 max-w-lg mx-auto">
              Call <a href="tel:+919150001234" className="text-white font-bold hover:underline">+91 91500 01234</a> to book a free demo class or fill the enquiry form.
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
          <div className="container-wide max-w-4xl">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-amber-700 leading-relaxed">
                  Examination dates, eligibility, fees, and patterns are subject to change.
                  Always verify from <strong>{exam.conductingAuth || 'the official conducting authority'}</strong>.
                  Global Minds Academy is an independent preparation platform — not affiliated with any exam authority or government body.
                  {exam.officialWebsite && (
                    <a href={exam.officialWebsite} target="_blank" rel="noopener noreferrer" className="ml-1 underline font-semibold">Visit official website.</a>
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}