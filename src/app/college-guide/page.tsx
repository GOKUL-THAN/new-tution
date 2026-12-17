import { T } from '@/components/site/SiteText';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CollegeGuideClient from '@/components/college/CollegeGuideClient';
import prisma from '@/lib/db';
import { ExternalLink, GraduationCap, AlertCircle, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'College Guide — IITs, NITs, AIIMS, Medical Colleges & Counselling',
  description:
    'Discover and compare IITs, NITs, AIIMS, and engineering & medical colleges in India and Tamil Nadu. Official links, entrance exam requirements, and JoSAA/MCC/TNEA counselling guide.',
};

const counsellingProcesses = [
  {
    title: 'JoSAA — For IITs & NITs',
    steps: [
      'Qualify JEE Advanced (for IITs) or JEE Main (for NITs/IIITs)',
      'Register on JoSAA portal (josaa.admissions.nic.in)',
      'Fill choices of colleges and branches',
      'Participate in multiple rounds of seat allotment',
      'Accept seat, pay fees, and report to institution',
    ],
    url: 'https://josaa.admissions.nic.in/',
    color: 'bg-blue-600',
  },
  {
    title: 'MCC — For MBBS/BDS (AIQ)',
    steps: [
      'Qualify NEET UG with required percentile',
      'Register on MCC portal (mcc.nic.in)',
      'Fill choices from AIIMS, JIPMER, and AIQ seats in govt colleges',
      'Multiple counselling rounds for seat allotment',
      'Accept allotted college and complete admission formalities',
    ],
    url: 'https://mcc.nic.in/',
    color: 'bg-emerald-700',
  },
  {
    title: 'TNEA — Tamil Nadu Engineering',
    steps: [
      'Meet current PCM eligibility criteria',
      'Register on TNEA portal (tneaonline.org)',
      'Upload required academic documents for verification',
      'Participate in web-based counselling',
      'Seat allotted based on merit rank',
    ],
    url: 'https://www.tneaonline.org/',
    color: 'bg-amber-500',
  },
  {
    title: 'TN Medical Counselling',
    steps: [
      'Qualify NEET UG',
      'Register on TN Medical Selection portal',
      'Fill college preferences for TN state quota seats',
      'Multiple rounds of counselling',
      'Document verification and admission at allotted college',
    ],
    url: 'https://tnmedicalselection.net/',
    color: 'bg-blue-700',
  },
];

export default async function CollegeGuidePage() {
  const rows = await prisma.institution.findMany({
    where: { isActive: true },
    orderBy: { name: 'asc' },
  });

  const institutions = rows.map((r) => ({
    id: r.id,
    name: r.name,
    slug: r.slug,
    type: r.type,
    location: r.location,
    state: r.state,
    officialWebsite: r.officialWebsite,
    prospectusLink: r.prospectusLink,
    description: r.description,
    entranceExams: r.entranceExams,
    coursesOffered: r.coursesOffered,
    academicYear: r.academicYear,
    lastVerified: r.lastVerified ? r.lastVerified.toISOString() : null,
  }));

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-16 relative overflow-hidden border-b border-slate-200/80">
          <div className="container-wide relative z-10">
            <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6 font-medium" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-slate-900 transition-colors"><T>Home</T></Link>
              <span>/</span>
              <span className="text-slate-900 font-semibold"><T>College Guide</T></span>
            </nav>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-5 shadow-xs">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <T>IITs · NITs · AIIMS · TN Colleges &amp; Counselling</T>
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-5 tracking-tight">
                <T>Higher Education</T>{' '}<span className="text-blue-600"><T>College Guide</T></span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                <T>Explore and compare engineering, medical, and university institutions across India and Tamil Nadu. All official portal links are maintained for verification.</T>
              </p>
            </div>
          </div>
        </section>

        <section className="bg-amber-50 border-b border-amber-200">
          <div className="container-wide py-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">
                <strong><T>Disclaimer:</T></strong>{' '}<T>College information is for guidance only. We do not publish unverified cutoff ranks, placement statistics, or salary guarantees — always verify seat intake, fees, and cutoffs directly on official institutional and counselling websites.</T>
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <CollegeGuideClient institutions={institutions} />
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title mb-3"><T>Counselling Processes</T></h2>
            <p className="text-gray-500 mb-10"><T>Step-by-step guide to each admission counselling process. Always refer to the official portal for exact schedules.</T></p>

            <div className="grid md:grid-cols-2 gap-6">
              {counsellingProcesses.map((proc) => (
                <div key={proc.title} className="bg-slate-50 rounded-2xl border border-gray-200 p-6">
                  <div className={`w-3 h-3 rounded-full ${proc.color} mb-4`} />
                  <h3 className="font-display font-bold text-gray-900 mb-4"><T>{proc.title}</T></h3>
                  <ol className="space-y-2.5 mb-5">
                    {proc.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                        <span className={`w-5 h-5 rounded-full ${proc.color} text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5`}>
                          {i + 1}
                        </span>
                        <T>{step}</T>
                      </li>
                    ))}
                  </ol>
                  <a href={proc.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline">
                    <T>Official Portal</T>{' '}<ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-gradient-to-b from-blue-50/50 via-slate-50 to-white border-t border-blue-100">
          <div className="container-wide text-center">
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 mb-4">
              <T>Need Counselling Guidance?</T>
            </h2>
            <p className="text-slate-600 mb-8 max-w-lg mx-auto font-medium">
              <T>Book a free counselling session with our academic mentors to align your exam preparation with target institutions.</T>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn bg-blue-600 text-white hover:bg-blue-700 font-bold px-8 py-3"><T>Book Counselling</T></Link>
              <Link href="/career-paths" className="btn bg-white border-2 border-slate-300 text-slate-800 hover:border-blue-600 hover:text-blue-600 px-8 py-3">
                <T>Career Paths</T>{' '}<ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
