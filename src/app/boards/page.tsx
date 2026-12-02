import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BoardsExplorerClient from '@/components/boards/BoardsExplorerClient';
import { EDUCATION_BOARDS } from '@/data/education';
import { BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Education Boards and Classes 6–12 | Global Minds Academy',
  description:
    'Browse CBSE, ICSE/ISC, Tamil Nadu State Board (Samacheer Kalvi), Matriculation, IB, and Cambridge IGCSE curriculum details, board comparisons, and class pathways.',
};

const OFFICIAL_BOARD_SOURCES = [
  { board: 'CBSE (Classes 6–12; 1–5 on request)', body: 'Central Board of Secondary Education / NCERT', url: 'https://cbseacademic.nic.in/', year: '2026-27', verified: '2026-12-02', status: 'Verified Active' },
  { board: 'TN State Board (Samacheer Kalvi)', body: 'Tamil Nadu Directorate of Government Examinations', url: 'https://dge.tn.gov.in/', year: '2026-27', verified: '2026-12-02', status: 'Verified Active' },
  { board: 'ICSE (Classes 6–10) & ISC (11–12)', body: 'Council for the Indian School Certificate Examinations', url: 'https://cisce.org/', year: '2026-27', verified: '2026-12-02', status: 'Verified Active' },
  { board: 'IB MYP / Diploma Programme', body: 'International Baccalaureate Organization', url: 'https://www.ibo.org/', year: '2026-27', verified: '2026-12-02', status: 'Confirm Subjects at Enquiry' },
  { board: 'Cambridge IGCSE / AS & A Level', body: 'Cambridge Assessment International Education', url: 'https://www.cambridgeinternational.org/', year: '2026-27', verified: '2026-12-02', status: 'Confirm Series at Enquiry' },
];

export default function BoardsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-32">
        <section className="container-wide pb-12">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-800">
            <BookOpen className="h-4 w-4" />
            School Tuition · Classes 6–12 Structured Batches
          </p>
          <h1 className="mb-4 text-4xl font-black text-slate-900 sm:text-5xl">Education Boards</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">
            Select a board to view its separate curriculum outline, class pathways, and supported subjects. We never mix syllabi across boards — each batch follows the specific textbook and examination structure of that board.
          </p>
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 max-w-3xl flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Availability Clarification:</strong> Structured group batches operate actively for <strong>Classes 6–12</strong> (CBSE, Samacheer Kalvi, Matriculation, ICSE/ISC). Primary classes (1–5) and IB / Cambridge IGCSE / AS-A Level subjects are offered by confirmation and bespoke faculty allocation — please{' '}
              <Link href="/admissions" className="underline font-semibold">confirm during admission counselling</Link>.
            </span>
          </div>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="container-wide">
            <BoardsExplorerClient boards={EDUCATION_BOARDS} />
          </div>
        </section>

        {/* CBSE vs TN Samacheer Comparison */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-5xl space-y-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-slate-900">CBSE vs Tamil Nadu State Board (Samacheer Kalvi)</h2>
              <p className="text-sm text-slate-600 mt-1">
                Parents frequently compare these two curricula before selecting batches or competitive exam tracks.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="text-left px-4 py-3">Dimension</th>
                    <th className="text-left px-4 py-3">CBSE (NCERT Curriculum)</th>
                    <th className="text-left px-4 py-3">TN State Board (Samacheer Kalvi)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 text-xs sm:text-sm">
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">Governing Authority</td>
                    <td className="px-4 py-3">CBSE / NCERT (National)</td>
                    <td className="px-4 py-3">TN DGE / SCERT Tamil Nadu (State)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">Instruction Medium</td>
                    <td className="px-4 py-3">Primarily English (bilingual explanation in GMA batches)</td>
                    <td className="px-4 py-3">Both Tamil Medium and English Medium batches available</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">Board Exams</td>
                    <td className="px-4 py-3">Class 10 AISSE &amp; Class 12 AISSCE</td>
                    <td className="px-4 py-3">Class 10 SSLC &amp; Class 11/12 HSC</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold text-slate-900">JEE / NEET Synergy</td>
                    <td className="px-4 py-3">NCERT textbooks directly match JEE Main &amp; NEET UG base syllabus</td>
                    <td className="px-4 py-3">Strong conceptual base; GMA bridges extra NCERT topics for NEET / JEE</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Official Verification Table */}
        <section className="section-padding bg-slate-50 border-t border-slate-200">
          <div className="container-wide max-w-5xl space-y-4">
            <h2 className="text-xl font-display font-bold text-slate-900">Official Curriculum Sources &amp; Verification</h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase">
                  <tr>
                    <th className="text-left px-4 py-3">Board</th>
                    <th className="text-left px-4 py-3">Official Authority</th>
                    <th className="text-left px-4 py-3">Academic Year</th>
                    <th className="text-left px-4 py-3">Last Verified</th>
                    <th className="text-left px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {OFFICIAL_BOARD_SOURCES.map((row) => (
                    <tr key={row.board}>
                      <td className="px-4 py-3 font-semibold text-slate-900">{row.board}</td>
                      <td className="px-4 py-3">
                        <a href={row.url} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline">
                          {row.body}
                        </a>
                      </td>
                      <td className="px-4 py-3">{row.year}</td>
                      <td className="px-4 py-3 font-mono">{row.verified}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
