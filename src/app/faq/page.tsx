import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions ÔÇö Global Minds Academy',
  description:
    'Frequently asked questions about Global Minds Academy, Perumbakkam Chennai ÔÇö CBSE, ICSE, TN State Board tuition, JEE, NEET, fees, timings, and admissions.',
};

const faqCategories = [
  {
    category: 'About Global Minds Academy',
    questions: [
      {
        q: 'What is Global Minds Academy?',
        a: 'Global Minds Academy is a tuition and exam-preparation centre based in Perumbakkam, Chennai. We offer school tuition for Classes 6ÔÇô12 (CBSE, ICSE, TN State Board, IB, IGCSE), and dedicated coaching for JEE Main, JEE Advanced, NEET UG, and Olympiads.',
      },
      {
        q: 'Where is Global Minds Academy located?',
        a: 'Our main centre is at Perumbakkam Main Road, near the Perumbakkam Bus Terminus, Chennai ÔÇô 600 100, Tamil Nadu. We also offer live online classes for students across India.',
      },
      {
        q: 'How do I reach the centre?',
        a: 'We are located on Perumbakkam Main Road, close to the Perumbakkam Bus Terminus. The centre is accessible from OMR, Sholinganallur, Medavakkam, and Tambaram. Call us on +91 91500 01234 for directions.',
      },
      {
        q: 'What are the working hours?',
        a: 'Our centre is open Monday to Saturday, 8 AM to 8 PM. Office enquiries are answered during these hours. For urgent queries, WhatsApp us on +91 91500 01234 at any time.',
      },
      {
        q: 'Can I book a free demo class?',
        a: 'Yes. We offer a free trial class for new students. Contact us via the enquiry form, call +91 91500 01234, or WhatsApp us to schedule your demo class at a convenient time.',
      },
    ],
  },
  {
    category: 'Courses & Boards',
    questions: [
      {
        q: 'Which boards do you cover?',
        a: 'We cover CBSE, ICSE, ISC (Classes 11ÔÇô12), Tamil Nadu State Board (Samacheer Kalvi), Tamil Nadu Matriculation Board, IB, and IGCSE. If your board is not listed, please contact us.',
      },
      {
        q: 'Do you teach Tamil Nadu State Board students?',
        a: 'Yes. Tamil Nadu State Board (Samacheer Kalvi) tuition is one of our core offerings, especially for Classes 10, 11, and 12. Our teachers are experienced with the TN Board exam pattern and cover both Tamil Medium and English Medium.',
      },
      {
        q: 'Do you teach in Tamil?',
        a: "Yes. Our teachers can explain concepts in both Tamil and English. Many of our students from Tamil Nadu State Board and Matriculation batches are taught in Tamil or in a mixed TamilÔÇôEnglish format, depending on the student's preference.",
      },
      {
        q: 'Which subjects do you offer?',
        a: 'For Classes 6ÔÇô10: Mathematics, Science (Physics, Chemistry, Biology), Social Science, English, and Tamil/Hindi. For Classes 11ÔÇô12: PCM (Physics, Chemistry, Mathematics), PCB (Physics, Chemistry, Biology), Commerce (Accountancy, Business Studies, Economics), and English. JEE batches cover PCM; NEET batches cover PCB.',
      },
      {
        q: 'How many students are in each batch?',
        a: 'We keep batch sizes small ÔÇö typically 15 to 25 students ÔÇö to ensure every student gets personal attention from the teacher.',
      },
    ],
  },
  {
    category: 'JEE & NEET Preparation',
    questions: [
      {
        q: 'Do you offer JEE preparation?',
        a: 'Yes. We offer structured preparation for JEE Main and JEE Advanced, covering Physics, Chemistry, and Mathematics. Our JEE batches include daily classes, weekly mock tests, DPP (Daily Practice Problems), doubt sessions, and performance analytics.',
      },
      {
        q: 'Do you offer NEET preparation?',
        a: 'Yes. Our NEET UG programme covers Physics, Chemistry, and Biology with an emphasis on NCERT. Students practice with NEET-pattern mock tests, previous year question papers, and regular doubt-clearing sessions.',
      },
      {
        q: 'Can I join JEE/NEET coaching along with school board preparation?',
        a: 'Yes. Our Class 11 and 12 integrated batches prepare students for both their board examinations and JEE or NEET simultaneously. The curriculum is planned so board and entrance exam preparation complement each other.',
      },
    ],
  },
  {
    category: 'Classes, Timings & Fees',
    questions: [
      {
        q: 'What are the batch timings?',
        a: 'We run four timing slots: Morning (7:00ÔÇô9:00 AM, before school hours), Evening (4:30ÔÇô7:00 PM, after school hours), Weekend (Saturday and Sunday), and Full-Day (for JEE/NEET intensive and dropper batches). Contact us for the current schedule.',
      },
      {
        q: 'What is the fee structure?',
        a: 'Fees vary by programme, class, and batch type. As a guide, school tuition batches start from Ôé╣2,000 per month (TN Board) and Ôé╣2,500 per month (CBSE/ICSE). JEE/NEET intensive batches start from Ôé╣5,000 per month. Contact us for a precise fee quote. We also offer fee concessions for merit students.',
      },
      {
        q: 'Is there a registration fee?',
        a: 'There is a one-time registration and study-material fee at enrolment. Contact us or visit the centre to get the current admission fee details.',
      },
      {
        q: 'Do you offer any discounts or scholarships?',
        a: 'Yes. We offer merit-based fee concessions for students who score above 90% in their previous exam. We also run an early-bird discount for students who enrol before the academic year begins in June. Contact us to find out what is currently available.',
      },
    ],
  },
  {
    category: 'Online Learning',
    questions: [
      {
        q: 'Do you offer online classes?',
        a: 'Yes. We offer live online classes via Zoom and our own learning platform. Online students get access to recorded lectures, study material, mock tests, and doubt support ÔÇö the same as offline students.',
      },
      {
        q: 'What is the difference between offline and online classes?',
        a: 'Offline classes take place at our Perumbakkam centre and suit students who prefer a structured classroom environment. Online classes suit students in other cities or those who cannot commute. Both formats use the same curriculum, teachers, and assessments.',
      },
    ],
  },
  {
    category: 'Parents',
    questions: [
      {
        q: "Can parents track their child's progress?",
        a: 'Yes. Parents receive regular SMS and WhatsApp updates after tests and assessments. For enrolled students, a parent dashboard is available showing attendance, test scores, assignment completion, and teacher remarks.',
      },
      {
        q: 'How often do you communicate with parents?',
        a: "We send monthly progress reports and conduct parentÔÇôteacher meetings every quarter. Parents can also call or WhatsApp us at any time during working hours for an update on their child's progress.",
      },
      {
        q: 'Is student data safe?',
        a: "Yes. We handle student information with care. Test results, attendance, and personal details are only shared with the student's parent or guardian. We do not share student information with third parties.",
      },
    ],
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqCategories.flatMap((cat) =>
    cat.questions.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    }))
  ),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main>
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="container-wide text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-4">
              Help &amp; Support Centre
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Find answers about our programmes, boards, timings, fees, and admissions.
              Based in Perumbakkam, Chennai ÔÇö serving CBSE, ICSE, TN State Board, JEE, and NEET students.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide max-w-3xl">
            {faqCategories.map((cat) => (
              <div key={cat.category} className="mb-12">
                <h2 className="text-xl font-display font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">
                  {cat.category}
                </h2>
                <div className="space-y-4">
                  {cat.questions.map((faq, i) => (
                    <div key={i} className="card p-6">
                      <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-brand-50 border border-brand-200 rounded-2xl p-6 text-center mt-4">
              <p className="font-semibold text-gray-900 mb-2">Still have questions?</p>
              <p className="text-sm text-gray-500 mb-5">
                Call us on <a href="tel:+919150001234" className="text-brand-600 font-semibold">+91 91500 01234</a> (MonÔÇôSat, 8 AMÔÇô8 PM)
                or use the form below.
              </p>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
