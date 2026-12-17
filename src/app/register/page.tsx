'use client';

import { T } from '@/components/site/SiteText';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, GraduationCap, Loader2, Lock, Mail, Phone, User, Users } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<'STUDENT' | 'PARENT'>('STUDENT');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stream, setStream] = useState('JEE Preparation');
  const [school, setSchool] = useState('');
  const [password, setPassword] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setError('Please accept the Terms of Service and Privacy Policy.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          password,
          role,
          stream: role === 'STUDENT' ? stream : undefined,
          school: role === 'STUDENT' ? school : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const details = data.details ? Object.values(data.details).flat().join(', ') : '';
        setError(details || data.error || 'Registration failed.');
        return;
      }

      router.push(data.redirectTo || (role === 'PARENT' ? '/parent/dashboard' : '/student/dashboard'));
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-28 pb-16">
        <div className="container-wide max-w-4xl">
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-2 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-xs font-semibold">
                <GraduationCap className="w-4 h-4" />
                <T>Student &amp; Parent Registration</T>
              </div>
              <h1 className="text-3xl font-display font-black text-slate-900">
                <T>Create Your Global Minds Account</T>
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                <T>Register as a Student to take the free Diagnostic Test, use the Practice Hub, and access enrolled courses — or register as a Parent to monitor your child&apos;s attendance, progress, and fees.</T>
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  'Free Diagnostic Assessment & Personalised Roadmap',
                  'Chapter Drills, Mock Tests & Error Notebook',
                  'Parent-child account linking for progress tracking',
                  'Offline batch students can also use setup links from admissions',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><T>{item}</T></span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <p className="text-xs text-slate-500">
                  <T>Already have an account?</T>{' '}
                  <Link href="/login" className="font-semibold text-brand-700 hover:underline">
                    <T>Sign in here</T>
                  </Link>
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 card p-6 sm:p-8 border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <Image src="/logo-new.png" alt="Global Minds Academy" width={140} height={35} className="shrink-0" />
                <div className="inline-flex rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setRole('STUDENT')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      role === 'STUDENT' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5" />{' '}<T>Student</T>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('PARENT')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      role === 'PARENT' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />{' '}<T>Parent</T>
                  </button>
                </div>
              </div>

              {error && (
                <div role="alert" className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                  <T>{error}</T>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-first" className="block text-xs font-semibold text-slate-700 mb-1">
                      <T>First Name *</T>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-first"
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="input-field pl-9"
                        placeholder="First name"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="reg-last" className="block text-xs font-semibold text-slate-700 mb-1">
                      <T>Last Name *</T>
                    </label>
                    <input
                      id="reg-last"
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="input-field"
                      placeholder="Last name"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      <T>Email Address *</T>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input-field pl-9"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="reg-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                      <T>Mobile Number</T>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="input-field pl-9"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                </div>

                {role === 'STUDENT' && (
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="reg-stream" className="block text-xs font-semibold text-slate-700 mb-1">
                        <T>Academic / Exam Goal</T>
                      </label>
                      <select
                        id="reg-stream"
                        value={stream}
                        onChange={(e) => setStream(e.target.value)}
                        className="input-field"
                      >
                        <option value="JEE Preparation">JEE Main &amp; Advanced</option>
                        <option value="NEET UG">NEET UG Medical</option>
                        <option value="School Tuition">School Tuition (Classes 6–12)</option>
                        <option value="CUET / University">CUET UG / University</option>
                        <option value="Olympiads">Olympiads</option>
                        <option value="Languages">Language Learning</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="reg-school" className="block text-xs font-semibold text-slate-700 mb-1">
                        <T>School / Institution (optional)</T>
                      </label>
                      <input
                        id="reg-school"
                        type="text"
                        value={school}
                        onChange={(e) => setSchool(e.target.value)}
                        className="input-field"
                        placeholder="School name"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="reg-password" className="block text-xs font-semibold text-slate-700 mb-1">
                    <T>Password * (min 8 chars, upper, lower &amp; digit)</T>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-password"
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-field pl-9"
                      placeholder="Create a strong password"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300"
                    required
                  />
                  <span>
                    <T>I agree to the</T>{' '}
                    <Link href="/terms" className="text-brand-700 underline"><T>Terms of Service</T></Link>{' '}<T>and</T>{' '}
                    <Link href="/privacy" className="text-brand-700 underline"><T>Privacy Policy</T></Link>{' '}<T>(including guardian consent where under 18).</T>
                  </span>
                </label>

                <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <T>Create</T>{' '}<T>{role === 'PARENT' ? 'Parent' : 'Student'}</T>{' '}<T>Account</T>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
