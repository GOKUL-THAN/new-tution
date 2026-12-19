'use client';

import { T } from '@/components/site/SiteText';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, CheckCircle } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const verified = searchParams.get('verified');
  const reset = searchParams.get('reset');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }

      const next = searchParams.get('next');
      const safeNext = next && /^\/(?![/\\])/.test(next) ? next : null;
      let target = '/student/dashboard';
      if (data.user.role === 'STUDENT') {
        target = safeNext?.startsWith('/student/') ? safeNext : '/student/dashboard';
      } else if (data.user.role === 'PARENT') {
        target = safeNext?.startsWith('/parent/') ? safeNext : '/parent/dashboard';
      } else if (['TEACHER', 'MENTOR'].includes(data.user.role)) {
        target = safeNext?.startsWith('/teacher/') ? safeNext : '/teacher/dashboard';
      } else if (data.redirectTo) {
        target = safeNext?.startsWith('/admin') ? safeNext : data.redirectTo;
      } else {
        target = '/admin';
      }
      window.location.assign(target);
      return;
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Brand */}
      <div className="auth-visual hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-50 via-teal-50/50 to-emerald-50/50 border-r border-slate-200 relative items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,107,90,0.06),transparent_60%)] pointer-events-none" />
        <div className="relative z-10 text-center max-w-md">
          <Link href="/" className="inline-flex items-center gap-3.5 mb-8">
            <Image src="/logo-new.png" alt="Global Minds Academy" width={224} height={56} priority className="shrink-0" />
            <div className="text-left">
              <span className="font-display font-black text-2xl text-brand-800 block"><T>GLOBAL MINDS</T></span>
              <span className="text-[10px] uppercase tracking-widest text-accent-600 font-bold"><T>BUILD SKILLS | OWN THE FUTURE</T></span>
            </div>
          </Link>
          <h1 className="text-3xl font-display font-black text-slate-900 mb-4">
            <T>Welcome back to your learning workspace</T>
          </h1>
          <p className="text-slate-600 font-medium leading-relaxed">
            <T>Sign in to access your Student Portal, Parent Dashboard, Faculty Workspace, or Administration Panel.</T>
          </p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-gray-50">
        <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_24px_70px_-32px_rgba(5,12,38,0.38)] sm:p-9">
          <Link href="/" className="lg:hidden flex items-center gap-2.5 mb-8">
            <Image src="/logo-new.png" alt="Global Minds Academy" width={160} height={40} priority className="shrink-0" />
            <div className="text-left">
              <span className="font-display font-black text-base text-brand-800 block"><T>GLOBAL MINDS</T></span>
              <span className="text-[9px] uppercase tracking-widest text-accent-600 font-bold"><T>BUILD SKILLS | OWN THE FUTURE</T></span>
            </div>
          </Link>

          <h2 className="text-2xl font-display font-bold text-gray-900 mb-2"><T>Sign in to your account</T></h2>
          <p className="text-gray-500 mb-8"><T>Access your student, parent, instructor, or admin account.</T></p>

          {verified === '1' && (
            <div className="flex items-center gap-2 bg-success-50 text-success-700 px-4 py-3 rounded-xl text-sm mb-6">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <T>Email verified successfully! You can now sign in.</T>
            </div>
          )}

          {reset === '1' && (
            <div className="flex items-center gap-2 bg-success-50 text-success-700 px-4 py-3 rounded-xl text-sm mb-6">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <T>Password reset successfully. Please sign in with your new password.</T>
            </div>
          )}

          {error && (
            <div role="alert" className="bg-danger-50 text-danger-600 px-4 py-3 rounded-xl text-sm mb-6">
              <T>{error}</T>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1"><T>Email Address</T></label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="password" className="text-sm font-medium text-gray-700"><T>Password</T></label>
                <Link href="/forgot-password" className="text-sm text-brand-600 hover:text-brand-700 font-medium">
                  <T>Forgot password?</T>
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full btn-lg"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <T>Sign In</T>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            <T>New student or parent?</T>{' '}
            <Link href="/register" className="font-semibold text-brand-600 hover:text-brand-700">
              <T>Create a free account</T>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <LoginForm />
    </Suspense>
  );
}
