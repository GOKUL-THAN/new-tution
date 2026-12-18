import { T } from '@/components/site/SiteText';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FaqBlock from '@/components/seo/FaqBlock';
import { pageMetadata } from '@/lib/seo';
import { PAGE_FAQS } from '@/data/seo/pageFaqs';
import { EDUCATION_BOARDS, CLASS_NUMBERS } from '@/data/education';
import { ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import PageHero from '@/components/layout/PageHero';
import FaqSection from '@/components/layout/FaqSection';

export const metadata: Metadata = pageMetadata({
  title: "School Tuition in Perumbakkam, Chennai — Classes 6–12, CBSE, ICSE, TN Board, IB, IGCSE",
  description: "School tuition for Classes 6–12 in Perumbakkam, Chennai across CBSE, ICSE, Tamil Nadu State Board, IB and Cambridge IGCSE. Batches of up to 15; English and Tamil.",
  path: '/school-tuition',
});

export default function SchoolTuitionPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <PageHero
          crumbs={[{"label":"Home","href":"/"},{"label":"School Tuition"}]}
          badge="School Tuition · Classes 6–12"
          icon="book-open"
          title="School tuition, by board and class"
          text="Explore curriculum information and class-level subject guidance for CBSE, IB and IGCSE. Choose a board or start with a class."
          actions={[{"label":"Browse Classes 6–12","href":"/classes","accent":true},{"label":"Ask about enrolment","href":"/contact"}]}
        />

        <section className="section-padding bg-white" id="boards">
          <div className="container-wide">
            <div className="mb-10">
              <h2 className="section-title"><T>Choose an education board</T></h2>
              <p className="section-subtitle mt-3">
                <T>Board programmes and grade mappings can differ. Each page outlines the usual
                curriculum stages and the classes covered here.</T>
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {EDUCATION_BOARDS.map((board) => (
                <article key={board.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="mb-2 text-sm font-semibold text-brand-700"><T>{board.curriculum}</T></p>
                  <h3 className="mb-2 text-xl font-bold text-slate-900"><T>{board.menuName}</T></h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600"><T>{board.description}</T></p>
                  <p className="mb-5 text-sm text-slate-500">
                    <T>Available class information:</T>{' '}{board.classes[0]}-{board.classes[board.classes.length - 1]}
                  </p>
                  <Link
                    href={`/boards/${board.slug}`}
                    className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900"
                  >
                    <T>View board and class information</T>{' '}<ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-slate-50">
          <div className="container-wide">
            <div className="mb-8 flex items-center gap-3">
              <GraduationCap className="h-7 w-7 text-brand-700" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900"><T>Class information</T></h2>
                <p className="mt-1 text-slate-600"><T>Choose a class to see its learning stage and board options.</T></p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {CLASS_NUMBERS.map((classNumber) => (
                <Link
                  key={classNumber}
                  href={`/classes?class=${classNumber}#class-details-${classNumber}`}
                  className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:border-brand-500 hover:text-brand-700"
                >
                  <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500"><T>Class</T></span>
                  <span className="mt-1 block text-2xl font-black">{classNumber}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="section-padding bg-white">
          <div className="container-wide">
            <div className="mb-9 max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#2457A7]"><T>Learning stages</T></p>
              <h2 className="text-3xl font-black text-[#182338] sm:text-4xl"><T>Support for every school stage</T></h2>
              <p className="mt-4 max-w-2xl leading-7 text-[#667085]"><T>The learning approach changes as students move from foundations to board preparation and university readiness.</T></p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {[
                { title: "Classes 6–8", text: "Build foundations in Mathematics, Science, English and analytical problem-solving.", points: ["Conceptual understanding","Reading and writing skills","Scientific observation","Homework and revision guidance"], href: "/classes/class-6" },
                { title: "Classes 9–10", text: "Prepare for secondary examinations through structured revision and chapter-wise practice.", points: ["Board-aligned subjects","Chapter-wise practice","Revision schedules","Sample and previous papers"], href: "/classes/class-9" },
                { title: "Classes 11–12", text: "Develop advanced subject knowledge for board examinations and future university pathways.", points: ["Physics, Chemistry, Mathematics or Biology","Practical concepts","Advanced problem-solving","Board and entrance foundations"], href: "/classes/class-11" },
              ].map((s) => (
                <article key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-xl font-black text-[#182338]"><T>{s.title}</T></h3>
                  <p className="mt-3 text-sm leading-7 text-[#667085]"><T>{s.text}</T></p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2457A7]" />
                        <T>{p}</T>
                      </li>
                    ))}
                  </ul>
                  <Link href={s.href} className="mt-6 inline-flex items-center gap-2 font-bold text-[#2457A7] hover:text-[#102544]">
                    <T>Explore classes</T> <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FaqSection
          title="School Tuition FAQs"
          items={[{"q":"Which classes does the school tuition programme cover?","a":"The public programme information covers Classes 6–12. Confirm subject and board availability for the selected class directly with the academy."},{"q":"Which boards are covered?","a":"CBSE, IB and Cambridge IGCSE curriculum pathways are represented on the public website. International board subject availability depends on the current programme."},{"q":"Can I get class-specific guidance?","a":"Yes. Select a class from the class page or use the class links on the relevant board page."},{"q":"How do I confirm fees and schedules?","a":"Call or submit an enquiry through the contact page. Fees, dates and batch formats are confirmed by the academy before enrolment."}]}
        />
      </main>
      <FaqBlock faqs={PAGE_FAQS["school-tuition"]} />
      <Footer />
    </>
  );
}
