'use client';

import { T } from '@/components/site/SiteText';
import { useState } from 'react';
import { Compass, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const INTEREST_OPTIONS = [
  { id: 'Engineering', label: 'Building systems, coding, machines & quantitative problem-solving', exam: 'JEE Main / JEE Advanced / VITEEE', href: '/jee' },
  { id: 'Medicine', label: 'Biology, healthcare, human physiology & clinical service', exam: 'NEET UG', href: '/neet' },
  { id: 'Commerce', label: 'Finance, accounting, markets, business & management', exam: 'CUET UG / CA Foundation', href: '/entrance-exams/cuet-ug' },
  { id: 'Research', label: 'Pure sciences, physics/chemistry/math discovery & academia', exam: 'IISER IAT / CUET UG', href: '/entrance-exams' },
  { id: 'Law', label: 'Constitutional reasoning, debate, reading & legal policy', exam: 'CLAT', href: '/entrance-exams' },
  { id: 'Defence', label: 'Leadership, discipline, fitness & national service', exam: 'NDA / AFCAT', href: '/entrance-exams' },
];

export default function CareerAssessmentClient() {
  const [selected, setSelected] = useState<string>('Engineering');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [doneRef, setDoneRef] = useState('');
  const [error, setError] = useState('');

  const match = INTEREST_OPTIONS.find((o) => o.id === selected) ?? INTEREST_OPTIONS[0];

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          interest: `Career Counselling — ${match.id}`,
          source: 'CAREER_ASSESSMENT',
          message: `Career interest assessment result: ${match.id} (${match.exam})`,
          consentGiven: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit request.');
        return;
      }
      setDoneRef(data.referenceNo);
      setName('');
      setPhone('');
      setEmail('');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-padding bg-white border-b border-slate-200">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="card p-6 sm:p-8 border border-slate-200">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700 mb-3">
              <Compass className="w-4 h-4" />{' '}<T>Interactive Career Interest Check</T>
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">
              <T>Which area excites you most?</T>
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              <T>Select your primary interest to see relevant examinations and preparation pathways.</T>
            </p>
            <div className="space-y-2.5">
              {INTEREST_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelected(opt.id)}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm transition ${
                    selected === opt.id
                      ? 'bg-brand-50 border-brand-500 text-brand-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-brand-300'
                  }`}
                >
                  <span className="font-bold block"><T>{opt.id}</T></span>
                  <span className="text-xs text-slate-500"><T>{opt.label}</T></span>
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-xs font-bold uppercase text-brand-700"><T>Suggested Pathway</T></p>
              <p className="font-bold text-slate-900 mt-1"><T>{match.id}</T>{' '}<T>· Key Exams:</T>{' '}<T>{match.exam}</T></p>
              <Link href={match.href} className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline mt-2">
                <T>Explore</T>{' '}<T>{match.id}</T>{' '}<T>Preparation</T>{' '}<ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="card p-6 sm:p-8 border border-slate-200 bg-slate-50/70">
            <h3 className="text-xl font-display font-bold text-slate-900 mb-2">
              <T>Book Free Career Counselling</T>
            </h3>
            <p className="text-sm text-slate-600 mb-5">
              <T>Request a 1:1 session with our academic counsellor to review your stream options and study roadmap.</T>
            </p>
            {doneRef ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 space-y-2">
                <p className="font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />{' '}<T>Career Counselling Request Received</T>
                </p>
                <p><T>Reference No:</T>{' '}<strong><T>{doneRef}</T></strong><T>. Our counsellor will contact you shortly.</T></p>
              </div>
            ) : (
              <form onSubmit={handleBook} className="space-y-3">
                {error && <div className="rounded-xl bg-red-50 p-3 text-xs text-red-700"><T>{error}</T></div>}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1"><T>Student / Parent Name *</T></label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} className="input-field py-2.5 text-sm" />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1"><T>Phone *</T></label>
                    <input required minLength={10} value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1"><T>Email (optional)</T></label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field py-2.5 text-sm" />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-sm">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Request Counselling Session'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
