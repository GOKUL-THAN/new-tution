import { T } from '@/components/site/SiteText';
import Link from 'next/link';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-b from-teal-50/60 via-slate-50 to-white border-t border-teal-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(26,107,90,0.06),transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #0d5c9e 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      <div className="container-wide relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-sm font-semibold mb-6 shadow-sm">
          <Sparkles className="w-4 h-4 text-accent-500 shrink-0" />
          <T>Start Your Learning Journey Today</T>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-900 mb-6 max-w-3xl mx-auto leading-tight">
          <T>Ready to Transform Your</T>{' '}
          <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-accent-600 bg-clip-text text-transparent">
            <T>Academic Future?</T>
          </span>
        </h2>

        <p className="text-lg sm:text-xl text-slate-700 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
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
