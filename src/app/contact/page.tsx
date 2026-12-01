'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  Mail, Phone, MapPin, Send, Loader2, CheckCircle2,
  Clock, MessageCircle,
} from 'lucide-react';

const WHATSAPP_NUMBER = '919150001234'; // Replace with real WhatsApp number
const PHONE_DISPLAY   = '+91 91500 01234'; // Replace with real phone

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', studentClass: '', board: '',
    interest: '', message: '', consentGiven: false,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError]     = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json() as { error?: string; referenceNo?: string };
      if (!res.ok) { setError(data.error ?? 'Failed to submit. Please try again.'); return; }
      setSuccess(`Thank you! Your enquiry has been submitted. Reference: ${data.referenceNo ?? ''}`);
      setForm({ name: '', email: '', phone: '', studentClass: '', board: '', interest: '', message: '', consentGiven: false });
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-16 relative overflow-hidden border-b border-slate-200/80">
          <div className="container-wide text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-4">
              Admissions &amp; Enquiries
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-4 tracking-tight">
              Contact <span className="text-blue-600">Global Minds Academy</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
              Located in Perumbakkam, Chennai. Call, WhatsApp, or fill the form — we respond within 2 hours on working days.
            </p>
          </div>
        </section>

        {/* Quick contact bar */}
        <section className="bg-brand-600 py-4">
          <div className="container-wide flex flex-wrap items-center justify-center gap-6 text-white text-sm font-medium">
            <a href={`tel:${PHONE_DISPLAY.replace(/\s/g,'')}`} className="flex items-center gap-2 hover:text-amber-300 transition-colors">
              <Phone className="w-4 h-4" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27m%20interested%20in%20Global%20Minds%20Academy`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-amber-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <a href="mailto:info@globalmindsacademy.in" className="flex items-center gap-2 hover:text-amber-300 transition-colors">
              <Mail className="w-4 h-4" />
              info@globalmindsacademy.in
            </a>
            <span className="flex items-center gap-2 text-white/80">
              <Clock className="w-4 h-4" />
              Mon–Sat 8 AM – 8 PM
            </span>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide max-w-5xl">
            <div className="grid lg:grid-cols-5 gap-12">

              {/* Contact Info */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-xl font-display font-bold text-gray-900 mb-5">Our Details</h2>
                  <div className="space-y-5">

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-100 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-brand-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Centre Address</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          Global Minds Academy<br />
                          Perumbakkam Main Road,<br />
                          Near Perumbakkam Bus Terminus,<br />
                          Perumbakkam, Chennai – 600 100<br />
                          Tamil Nadu, India
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-100 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-brand-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Phone / WhatsApp</h3>
                        <a href={`tel:${PHONE_DISPLAY.replace(/\s/g,'')}`} className="text-sm text-brand-600 font-semibold hover:underline block">
                          {PHONE_DISPLAY}
                        </a>
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27m%20interested%20in%20Global%20Minds%20Academy`}
                          target="_blank" rel="noopener noreferrer"
                          className="text-xs text-emerald-600 font-medium hover:underline mt-0.5 block"
                        >
                          Click to WhatsApp →
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-100 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-brand-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                        <a href="mailto:info@globalmindsacademy.in" className="text-sm text-brand-600 hover:underline">
                          info@globalmindsacademy.in
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-brand-100 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-brand-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">Working Hours</h3>
                        <p className="text-sm text-gray-600">Monday – Saturday</p>
                        <p className="text-sm text-gray-600">8:00 AM – 8:00 PM</p>
                        <p className="text-xs text-gray-400 mt-1">Sundays: by appointment only</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Maps embed placeholder */}
                <div className="rounded-2xl overflow-hidden border border-gray-200 aspect-video bg-gray-100 flex items-center justify-center">
                  <div className="text-center text-gray-400 p-4">
                    <MapPin className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-xs font-medium text-gray-600">Perumbakkam, Chennai</p>
                    <p className="text-xs text-gray-400 mt-1">Near Bus Terminus</p>
                    <a
                      href="https://maps.google.com/?q=Perumbakkam+Chennai+Tamil+Nadu"
                      target="_blank" rel="noopener noreferrer"
                      className="text-xs text-brand-600 hover:underline mt-2 inline-block font-medium"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </div>
              </div>

              {/* Enquiry Form */}
              <div className="lg:col-span-3">
                <div className="card p-6 sm:p-8">
                  <h2 className="text-xl font-display font-bold text-gray-900 mb-2">Send an Enquiry</h2>
                  <p className="text-sm text-gray-500 mb-6">We reply within 2 hours on working days (Mon–Sat, 8 AM – 8 PM).</p>

                  {success && (
                    <div className="bg-success-50 text-success-600 px-4 py-3 rounded-xl text-sm mb-6 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      {success}
                    </div>
                  )}
                  {error && (
                    <div className="bg-danger-50 text-danger-600 px-4 py-3 rounded-xl text-sm mb-6">{error}</div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input id="name" type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required placeholder="Parent or student name" />
                      </div>
                      <div>
                        <label htmlFor="cphone" className="block text-sm font-medium text-gray-700 mb-1">Phone / WhatsApp *</label>
                        <input id="cphone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" required minLength={10} placeholder="+91 9XXXXXXXXX" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="cemail" className="block text-sm font-medium text-gray-700 mb-1">Email (optional)</label>
                      <input id="cemail" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" placeholder="For appointment confirmation" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="sclass" className="block text-sm font-medium text-gray-700 mb-1">Student Class</label>
                        <select id="sclass" value={form.studentClass} onChange={(e) => setForm({ ...form, studentClass: e.target.value })} className="input-field">
                          <option value="">Select class</option>
                          {Array.from({ length: 7 }, (_, i) => i + 6).map((n) => (
                            <option key={n} value={`Class ${n}`}>Class {n}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="board" className="block text-sm font-medium text-gray-700 mb-1">Board</label>
                        <select id="board" value={form.board} onChange={(e) => setForm({ ...form, board: e.target.value })} className="input-field">
                          <option value="">Select board</option>
                          <option value="CBSE">CBSE</option>
                          <option value="ICSE">ICSE</option>
                          <option value="ISC">ISC (Class 11–12)</option>
                          <option value="TN State Board">TN State Board (Samacheer Kalvi)</option>
                          <option value="TN Matriculation">TN Matriculation</option>
                          <option value="IB">IB</option>
                          <option value="IGCSE">IGCSE</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-1">I am interested in</label>
                      <select id="interest" value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className="input-field">
                        <option value="">Select programme</option>
                        <option value="School Tuition (Class 6–12)">School Tuition (Class 6–12)</option>
                        <option value="JEE Main Preparation">JEE Main Preparation</option>
                        <option value="JEE Advanced Preparation">JEE Advanced Preparation</option>
                        <option value="NEET UG Preparation">NEET UG Preparation</option>
                        <option value="Board Exam Preparation">Board Exam Preparation</option>
                        <option value="Olympiad Preparation">Olympiad / Scholarship</option>
                        <option value="Offline Batch">Offline Batch (Perumbakkam Centre)</option>
                        <option value="Online Classes">Online Live Classes</option>
                        <option value="Demo Class">Book a Free Demo Class</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                      <textarea id="message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-field min-h-[90px]" rows={3} placeholder="Tell us about your child's current class, board, and any specific help needed." />
                    </div>
                    <div className="flex items-start gap-3">
                      <input id="consent" type="checkbox" checked={form.consentGiven} onChange={(e) => setForm({ ...form, consentGiven: e.target.checked })} className="mt-1 rounded border-gray-300" required />
                      <label htmlFor="consent" className="text-sm text-gray-600">
                        I consent to Global Minds Academy contacting me about this enquiry. I have read the{' '}
                        <a href="/privacy" className="text-brand-600 underline">Privacy Policy</a>.
                      </label>
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary w-full">
                      {loading
                        ? <Loader2 className="w-5 h-5 animate-spin" />
                        : <><Send className="w-4 h-4" />Submit Enquiry</>
                      }
                    </button>
                    <p className="text-xs text-gray-400 text-center">
                      Or WhatsApp us directly:{' '}
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27m%20interested%20in%20Global%20Minds%20Academy`}
                        target="_blank" rel="noopener noreferrer"
                        className="text-emerald-600 font-semibold hover:underline"
                      >
                        {PHONE_DISPLAY}
                      </a>
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
