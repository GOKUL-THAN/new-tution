import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Image from 'next/image';
import Link from 'next/link';
import {
  GraduationCap, Users, Heart,
  Lightbulb, Shield, Globe, CheckCircle2, MapPin, Mail,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us — Global Minds Academy',
  description:
    'Global Minds Academy — education platform for Classes 6–12 and JEE and NEET preparation. Based in Perumbakkam, Chennai. Build Skills | Own the Future.',
};

const values = [
  { icon: GraduationCap, title: 'Academic Focus', desc: 'Study resources and practice for school and entrance preparation.' },
  { icon: Heart,         title: 'Student-Centred', desc: 'Learning information organised around classes, boards, and goals.' },
  { icon: Shield,        title: 'Trust & Safety', desc: 'We respect learner privacy and handle account information responsibly.' },
  { icon: Globe,         title: 'Accessible Education', desc: 'Based in Chennai, with information about online and offline learning.' },
  { icon: Lightbulb,     title: 'Useful Learning Tools', desc: 'Course information, study planning, and practice resources in one place.' },
  { icon: Users,         title: 'Community', desc: 'Tools and information for students, parents, and teachers.' },
];

const overview = [
  { value: 'Since 2016', label: 'Serving Chennai students',      sub: 'Perumbakkam, OMR corridor' },
  { value: '500+',       label: 'Students enrolled yearly',       sub: 'Classes 6–12, JEE, NEET' },
  { value: 'CBSE · ICSE · TN Board', label: 'Boards covered',    sub: 'IB, IGCSE, Matriculation too' },
  { value: 'JEE · NEET', label: 'Entrance exam coaching',        sub: 'Main, Advanced, UG Medical' },
];

const offerings = [
  'Tuition information for Classes 6–12',
  'Course discovery by class, board, and subject',
  'JEE Main and JEE Advanced exam preparation',
  'NEET UG exam preparation',
  'Olympiad and scholarship information',
  'Free learning resources and NCERT solutions',
  'Practice and study-planning tools',
  'Online and offline learning information',
  'Admissions and enquiry support',
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero — Premium Light Theme */}
        <section className="bg-gradient-to-b from-slate-50 via-teal-50/30 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.05),transparent_50%)] pointer-events-none" />
          <div className="container-wide relative z-10">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <Image src="/logo-new.png" alt="Global Minds Academy" width={224} height={56} priority />
                  <div>
                    <p className="font-display font-black text-xl text-[#0E3B43] uppercase tracking-wide">GLOBAL MINDS</p>
                    <p className="text-[10px] text-[#D98A12] uppercase tracking-widest font-bold">BUILD SKILLS | OWN THE FUTURE</p>
                  </div>
                </div>
                <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-5 leading-tight tracking-tight">
                  About <span className="text-brand-600">Global Minds Academy</span>
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Founded in 2016 in Perumbakkam, Chennai, Global Minds Academy was built with one
                  purpose: to give every student in the OMR corridor access to quality coaching that
                  was previously only available in distant coaching hubs. We offer school tuition for
                  Classes 6–12 across CBSE, ICSE, Tamil Nadu State Board, IB, and IGCSE, alongside
                  dedicated JEE and NEET preparation — taught in both English and Tamil.
                </p>
                <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Perumbakkam, Chennai, Tamil Nadu, India</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 text-sm mt-2 font-medium">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                  <a href="mailto:info@globalmindsacademy.in" className="hover:text-blue-600 text-slate-700 transition-colors">
                    info@globalmindsacademy.in
                  </a>
                </div>
              </div>
              {/* Learning pathways */}
              <div className="grid grid-cols-2 gap-4">
                {overview.map((s) => (
                  <div key={s.value} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm shadow-slate-100/50 hover:shadow-md hover:border-teal-300 transition-all text-center">
                    <p className="text-2xl sm:text-3xl font-display font-black text-blue-600 mb-1">{s.value}</p>
                    <p className="font-bold text-slate-800 text-sm">{s.label}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{s.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-4xl text-center">
            <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
              Our Mission
            </span>
            <h2 className="section-title mb-6">
              One Platform for All of{' '}
              <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                Academic India
              </span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Global Minds Academy brings information about school tuition, entrance preparation,
              courses, and study resources together, so learners and families can explore options
              and contact the academy from one place.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 hover:border-blue-400 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                    <v.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <div className="bg-gradient-to-br from-teal-50 via-slate-50 to-emerald-50 border border-teal-200/80 rounded-3xl p-8 sm:p-12 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 mb-8 text-center">
                What We Offer
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {offerings.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 bg-white border border-teal-100 rounded-xl p-3 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Reference note */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-3xl text-center">
            <h2 className="text-xl font-display font-bold text-gray-900 mb-4">Find a Learning Path</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Explore the available tuition, course, and exam-preparation information, or contact
              the academy to ask about current programme details and availability.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary bg-blue-600 hover:bg-blue-700">Get in Touch</Link>
              <Link href="/courses" className="btn-secondary">Browse Courses</Link>
            </div>
          </div>
        </section>

        {/* Teaching Methodology */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Our Teaching Methodology</h2>
            <p className="section-subtitle text-center mb-12">Five pillars that every GMA student experiences — from the first class to the final board exam.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {[
                { step: '1', title: 'Conceptual Clarity First', desc: 'Every topic starts with deep concept explanation — not shortcuts. We make sure students understand why, not just how.', color: 'bg-blue-600' },
                { step: '2', title: 'Daily Practice Problems', desc: "DPPs at three difficulty levels — easy, medium, and hard. Students solve them every day to reinforce what they've learnt.", color: 'bg-violet-600' },
                { step: '3', title: 'Weekly Assessments', desc: 'Chapter tests every week — timed, full-syllabus questions that mirror the real exam format and difficulty.', color: 'bg-emerald-600' },
                { step: '4', title: 'Error Analysis Cycle', desc: 'After every test, teachers review each wrong answer with the class. We track weak areas per student and assign targeted practice.', color: 'bg-amber-500' },
                { step: '5', title: 'Parent Progress Reports', desc: 'Monthly reports shared with parents — attendance, test scores, improvement areas, and teacher feedback.', color: 'bg-rose-600' },
              ].map((m) => (
                <div key={m.step} className="card p-5 text-center hover:shadow-md transition-shadow">
                  <div className={`w-10 h-10 rounded-full ${m.color} text-white font-black text-lg flex items-center justify-center mx-auto mb-3`}>{m.step}</div>
                  <h3 className="font-display font-bold text-gray-900 text-sm mb-2">{m.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Students Choose GMA */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Why Students Choose GMA</h2>
            <p className="section-subtitle text-center mb-12">Numbers and facts that reflect what happens inside our classrooms every year.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { stat: '95%+', label: 'Board Exam Pass Rate', desc: 'Our students consistently clear CBSE, ICSE, and TN Board examinations with strong scores.', color: 'from-emerald-500 to-teal-500' },
                { stat: 'JEE & NEET', label: 'Selections Every Year', desc: 'GMA students secure seats at NITs, IIITs, and medical colleges through JEE and NEET every year.', color: 'from-blue-500 to-indigo-600' },
                { stat: 'English & Tamil', label: 'Bilingual Teaching', desc: 'All subjects taught in both English and Tamil — no student is left behind due to language.', color: 'from-violet-500 to-purple-600' },
                { stat: '1:1', label: 'Doubt Sessions Available', desc: 'Personalised doubt-clearing with subject experts — scheduled 6 days a week at the Perumbakkam centre.', color: 'from-rose-500 to-orange-500' },
              ].map((item, i) => (
                <div key={i} className="card p-6 text-center hover:shadow-md transition-shadow">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <span className="text-white font-display font-black text-base leading-tight text-center px-1">{item.stat}</span>
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{item.label}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 text-center mt-6">* Pass rate and selection figures reflect our annual student cohort. Individual results vary.</p>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-brand-600">
          <div className="container-wide text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-3">Join Global Minds Academy</h2>
            <p className="text-blue-100/80 mb-6 max-w-lg mx-auto">
              Visit us in Perumbakkam, call <a href="tel:+919150001234" className="text-white font-bold hover:underline">+91 91500 01234</a>, or fill the online enquiry form.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/admissions" className="inline-flex items-center gap-2 bg-white text-brand-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 shadow-xl">Admissions Info</Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10">Contact Us</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
