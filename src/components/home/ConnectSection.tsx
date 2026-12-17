import { T } from '@/components/site/SiteText';
import { Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import EnquiryForm from '@/components/forms/EnquiryForm';

export default function ConnectSection() {
  return (
    <section className="section-padding scroll-mt-24 bg-gradient-to-br from-slate-50 via-teal-50/50 to-amber-50/40" id="connect">
      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-700">
            <T>We’re here to help</T>
          </p>
          <h2 className="section-title mb-4">
            <T>Let’s find the right</T>{' '}<span className="gradient-text"><T>learning path</T></span>
          </h2>
          <p className="section-subtitle mx-auto">
            <T>Tell us what you’re looking for and the academy team will follow up about available options.</T>
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="bg-brand-800 p-7 text-white sm:p-10">
            <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <MessageCircle className="h-6 w-6" />
            </span>
            <h3 className="mb-3 font-display text-2xl font-bold"><T>Tell us about your goals</T></h3>
            <p className="mb-8 leading-relaxed text-teal-50/80">
              <T>Whether you’re a student or parent, share a few details so our team can point you in the right direction.</T>
            </p>
            <div className="space-y-4 border-t border-white/15 pt-6 text-sm text-teal-50/90">
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" />
                <T>Enquiries go directly to the academy</T>
              </p>
              <p className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <T>Your information is handled according to our privacy policy</T>
              </p>
            </div>
          </div>
          <div className="p-6 sm:p-10">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
