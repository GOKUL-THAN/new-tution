import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight, MapPin, Users, Clock, BookOpen, CheckCircle2, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Offline Classes — In-Person Tuition',
  description:
    'Join Global Minds Academy\'s in-person offline classes in Chennai. Small batch sizes, experienced teachers, and personalised support for Classes 6–12.',
};

const benefits = [
  { icon: Users, title: 'Small Batch Sizes', desc: 'Limited seats per batch ensure focused attention and personal interaction with teachers.' },
  { icon: Clock, title: 'Scheduled Sessions', desc: 'Regular timetabled classes help students maintain consistent learning habits.' },
  { icon: BookOpen, title: 'Structured Teaching', desc: 'Clear lessons, practice, and review built into each session.' },
  { icon: CheckCircle2, title: 'Doubt Clearing', desc: 'Dedicated doubt sessions after each class to address individual questions.' },
  { icon: MapPin, title: 'Convenient Location', desc: 'Classes held at our centre with a safe, distraction-free learning environment.' },
  { icon: Phone, title: 'Parent Updates', desc: 'Regular feedback and attendance reports shared with parents and guardians.' },
];

const formats = [
  {
    label: 'Morning Batch',
    timing: '7:00 AM – 9:00 AM',
    bestFor: 'School students (before school)',
    desc: 'Ideal for students who prefer learning before the school day starts.',
  },
  {
    label: 'Evening Batch',
    timing: '4:30 PM – 7:00 PM',
    bestFor: 'School students (after school)',
    desc: 'Most popular slot — reinforces school lessons the same day.',
  },
  {
    label: 'Weekend Batch',
    timing: 'Saturday & Sunday',
    bestFor: 'All students',
    desc: 'Comprehensive coverage over weekends for students with busy weekday schedules.',
  },
  {
    label: 'JEE / NEET Intensive',
    timing: 'Daily 3–4 hour sessions',
    bestFor: 'Class 11, 12 & Repeaters',
    desc: 'Full-length daily coaching for serious entrance exam aspirants.',
  },
];

export default function OfflineClassesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero — Premium Light Theme */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-6 shadow-xs">
                <MapPin className="w-4 h-4 text-blue-600" />
                In-Person Centre · Chennai, Tamil Nadu
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-6 tracking-tight">
                Offline Classroom <span className="text-blue-600">Batches</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
                For students who learn best in a classroom. Small batches, expert teachers, structured daily sessions, and a distraction-free environment — all at our centre.
              </p>

              {/* Centre address card */}
              <div className="bg-white/80 border border-slate-200 rounded-2xl p-4 mb-6 inline-block text-left">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Global Minds Academy — Perumbakkam Centre</p>
                    <p className="text-slate-600 text-xs leading-relaxed mt-0.5">
                      Perumbakkam Main Road, Near Bus Terminus,<br />
                      Perumbakkam, Chennai – 600 100
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <a href="tel:+919150001234" className="text-xs text-brand-600 font-semibold hover:underline flex items-center gap-1">
                        <Phone className="w-3 h-3" /> +91 91500 01234
                      </a>
                      <a
                        href="https://maps.google.com/?q=Perumbakkam+Chennai+Tamil+Nadu"
                        target="_blank" rel="noopener noreferrer"
                        className="text-xs text-slate-500 hover:text-brand-600 hover:underline"
                      >
                        View on Map →
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-colors">
                  Enquire Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/admissions" className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-slate-50 shadow-xs transition-colors">
                  Admission Process
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Why Offline Classes?</h2>
            <p className="section-subtitle text-center mb-12">The classroom experience, enhanced.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((b, i) => (
                <div key={i} className="card-hover p-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center mb-4">
                    <b.icon className="w-6 h-6 text-brand-600" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 mb-2">{b.title}</h3>
                  <p className="text-sm text-gray-500">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Batch formats */}
        <section className="section-padding">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Batch Formats</h2>
            <p className="section-subtitle text-center mb-12">Choose the schedule that works for you.</p>
            <div className="grid sm:grid-cols-2 gap-6">
              {formats.map((f, i) => (
                <div key={i} className="card p-6">
                  <h3 className="font-display font-bold text-gray-900 text-lg mb-1">{f.label}</h3>
                  <p className="text-brand-600 font-semibold text-sm mb-1">{f.timing}</p>
                  <p className="text-xs text-gray-500 mb-3">Best for: {f.bestFor}</p>
                  <p className="text-sm text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-brand-600">
          <div className="container-wide text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              Interested in Joining?
            </h2>
            <p className="text-blue-100/80 mb-8 max-w-lg mx-auto">
              Seats are limited per batch. Contact us to check availability and schedule a free counselling session.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-brand-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 shadow-xl">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/admissions" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10">
                View Admissions
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
