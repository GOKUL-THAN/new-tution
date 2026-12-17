import { T } from '@/components/site/SiteText';
import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Image from 'next/image';
import Link from 'next/link';
import {
  GraduationCap, Users, Heart,
  Lightbulb, Shield, Globe, CheckCircle2, MapPin, Mail,
} from 'lucide-react';
import { PhoneLink, EmailLink, PhoneText, EmailText } from '@/components/site/SiteContact';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Global Minds Academy supports JEE and NEET preparation in Perumbakkam, Chennai. Build Skills | Own the Future.',
};

const values = [
  { icon: GraduationCap, title: 'Academic Focus', desc: 'Study resources and practice for entrance-exam preparation.' },
  { icon: Heart,         title: 'Student-Centred', desc: 'Learning support organised around individual goals.' },
  { icon: Shield,        title: 'Trust & Safety', desc: 'We respect learner privacy and handle account information responsibly.' },
  { icon: Globe,         title: 'Accessible Education', desc: 'Based in Chennai, with information about online and offline learning.' },
  { icon: Lightbulb,     title: 'Useful Learning Tools', desc: 'Course information, study planning, and practice resources in one place.' },
  { icon: Users,         title: 'Community', desc: 'Tools and information for students, parents, and teachers.' },
];

const overview = [
  { value: 'Since 2020', label: 'Serving Chennai students',      sub: 'Perumbakkam, OMR corridor' },
  { value: 'Chennai',     label: 'Local academic community',      sub: 'Perumbakkam and the OMR corridor' },
  { value: 'Online · In‑person', label: 'Learning formats',       sub: 'Flexible access to coaching' },
  { value: 'JEE · NEET', label: 'Entrance exam coaching',        sub: 'Main, Advanced, UG Medical' },
];

const offerings = [
  'JEE Main and JEE Advanced exam preparation',
  'NEET UG exam preparation',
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
                    <p className="font-display font-black text-xl text-brand-800 uppercase tracking-wide"><T>GLOBAL MINDS</T></p>
                    <p className="text-[10px] text-accent-600 uppercase tracking-widest font-bold"><T>BUILD SKILLS | OWN THE FUTURE</T></p>
                  </div>
                </div>
                <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-5 leading-tight tracking-tight">
                  <T>About</T>{' '}<span className="text-brand-600"><T>Global Minds Academy</T></span>
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  <T>Founded in 2020 in Perumbakkam, Chennai, Global Minds Academy was built with one
                  purpose: to give every student in the OMR corridor access to quality coaching that
                  was previously only available in distant coaching hubs. We focus on dedicated JEE
                  and NEET preparation, with structured lessons, practice, and student support.</T>
                </p>
                <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                  <span><T>Perumbakkam, Chennai, Tamil Nadu, India</T></span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 text-sm mt-2 font-medium">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                  <EmailLink className="hover:text-blue-600 text-slate-700 transition-colors">
                    <EmailText />
                  </EmailLink>
                </div>
              </div>
              {/* Learning pathways */}
              <div className="grid grid-cols-2 gap-4">
                {overview.map((s) => (
                  <div key={s.value} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm shadow-slate-100/50 hover:shadow-md hover:border-teal-300 transition-all text-center">
                    <p className={`${s.label === 'Learning formats' ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'} font-display font-black text-blue-600 mb-1`}><T>{s.value}</T></p>
                    <p className="font-bold text-slate-800 text-sm"><T>{s.label}</T></p>
                    <p className="text-slate-500 text-xs mt-0.5"><T>{s.sub}</T></p>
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
              <T>Our Mission</T>
            </span>
            <h2 className="section-title mb-6">
              <T>One Platform for All of</T>{' '}
              <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
                <T>Academic India</T>
              </span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              <T>Global Minds Academy brings entrance preparation, courses, and study tools together,
              so learners and families can explore options and contact the academy from one place.</T>
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-12"><T>Our Values</T></h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 hover:border-blue-400 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                    <v.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2"><T>{v.title}</T></h3>
                  <p className="text-sm text-gray-500"><T>{v.desc}</T></p>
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
                <T>What We Offer</T>
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {offerings.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 bg-white border border-teal-100 rounded-xl p-3 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-800 font-medium"><T>{item}</T></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Reference note */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide max-w-3xl text-center">
            <h2 className="text-xl font-display font-bold text-gray-900 mb-4"><T>Find a Learning Path</T></h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              <T>Explore the available course and exam-preparation information, or contact
              the academy to ask about current programme details and availability.</T>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary bg-blue-600 hover:bg-blue-700"><T>Get in Touch</T></Link>
              <Link href="/admissions" className="btn-secondary"><T>Explore Admissions</T></Link>
            </div>
          </div>
        </section>

        {/* Teaching Methodology */}
        <section className="section-padding bg-white">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3"><T>Our Teaching Methodology</T></h2>
            <p className="section-subtitle text-center mb-12"><T>Five pillars that support every GMA learner from first concepts to exam day.</T></p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {[
                { step: '1', title: 'Conceptual Clarity First', desc: 'Every topic starts with deep concept explanation — not shortcuts. We make sure students understand why, not just how.', color: 'bg-blue-600' },
                { step: '2', title: 'Daily Practice Problems', desc: "DPPs at three difficulty levels — easy, medium, and hard. Students solve them every day to reinforce what they've learnt.", color: 'bg-violet-600' },
                { step: '3', title: 'Weekly Assessments', desc: 'Chapter tests every week — timed, full-syllabus questions that mirror the real exam format and difficulty.', color: 'bg-emerald-600' },
                { step: '4', title: 'Error Analysis Cycle', desc: 'After every test, teachers review each wrong answer with the class. We track weak areas per student and assign targeted practice.', color: 'bg-amber-500' },
                { step: '5', title: 'Parent Progress Reports', desc: 'Monthly reports shared with parents — attendance, test scores, improvement areas, and teacher feedback.', color: 'bg-rose-600' },
              ].map((m) => (
                <div key={m.step} className="card p-5 text-center hover:shadow-md transition-shadow">
                  <div className={`w-10 h-10 rounded-full ${m.color} text-white font-black text-lg flex items-center justify-center mx-auto mb-3`}><T>{m.step}</T></div>
                  <h3 className="font-display font-bold text-gray-900 text-sm mb-2"><T>{m.title}</T></h3>
                  <p className="text-xs text-gray-500 leading-relaxed"><T>{m.desc}</T></p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Students Choose GMA */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3"><T>Why Students Choose GMA</T></h2>
            <p className="section-subtitle text-center mb-12"><T>Numbers and facts that reflect what happens inside our classrooms every year.</T></p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { stat: 'JEE & NEET', label: 'Entrance Exam Pathways', desc: 'Structured subject preparation and exam guidance for learners pursuing engineering and medical entrances.', color: 'from-blue-500 to-indigo-600' },
                { stat: '1:1', label: 'Doubt Sessions Available', desc: 'Personalised doubt-clearing with subject experts — scheduled 6 days a week at the Perumbakkam centre.', color: 'from-rose-500 to-orange-500' },
              ].map((item, i) => (
                <div key={i} className="card p-6 text-center hover:shadow-md transition-shadow">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <span className="text-white font-display font-black text-base leading-tight text-center px-1"><T>{item.stat}</T></span>
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2"><T>{item.label}</T></h3>
                  <p className="text-xs text-gray-500 leading-relaxed"><T>{item.desc}</T></p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-600 text-center mt-6"><T>* Pass rate and selection figures reflect our annual student cohort. Individual results vary.</T></p>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-brand-600">
          <div className="container-wide text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-3"><T>Join Global Minds Academy</T></h2>
            <p className="text-blue-100/80 mb-6 max-w-lg mx-auto">
              <T>Visit us in Perumbakkam, call</T>{' '}<PhoneLink className="text-white font-bold hover:underline"><PhoneText /></PhoneLink><T>, or fill the online enquiry form.</T>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/admissions" className="inline-flex items-center gap-2 bg-white text-brand-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 shadow-xl"><T>Admissions Info</T></Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10"><T>Contact Us</T></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
