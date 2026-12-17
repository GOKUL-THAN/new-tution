import { T } from '@/components/site/SiteText';
import Link from 'next/link';
import BackgroundVideo from '@/components/media/BackgroundVideo';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="section-padding isolate relative overflow-hidden">
      <BackgroundVideo id="4519" />
      <div className="absolute inset-0 bg-[#07122d]/75" />

      <div className="container-wide relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-sm font-semibold mb-6 shadow-sm">
          <Sparkles className="w-4 h-4 text-accent-500 shrink-0" />
          <T>Start Your Learning Journey Today</T>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white mb-6 max-w-3xl mx-auto leading-tight">
          <T>Ready to Transform Your</T>{' '}
          <span className="text-sky-300">
            <T>Academic Future?</T>
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-white font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
          <T>Join Global Minds Academy for expert-guided learning in Perumbakkam, Chennai.</T>
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Link
            href="/admissions"
            className="btn-highlight btn bg-accent-500 text-white hover:bg-accent-600 shadow-lg shadow-accent-500/25 px-8 py-4 text-base font-black rounded-2xl w-full sm:w-auto group transition-all"
          >
            <BookOpen className="w-5 h-5" />
            <T>Apply for Admission</T>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="#connect"
            className="btn border-2 border-slate-300 bg-white text-slate-800 hover:border-teal-600 hover:text-teal-700 hover:bg-teal-50/50 shadow-sm px-8 py-4 text-base font-bold rounded-2xl w-full sm:w-auto transition-all"
          >
            <T>Send an Enquiry</T>
          </a>
        </div>
      </div>
    </section>
  );
}
