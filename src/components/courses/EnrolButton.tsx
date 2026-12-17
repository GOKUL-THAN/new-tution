'use client';

import { T } from '@/components/site/SiteText';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

export default function EnrolButton({
  courseId,
  courseSlug,
  priceDisplay,
  isFree,
  alreadyEnrolled,
  isLoggedIn,
}: {
  courseId: string;
  courseSlug: string;
  priceDisplay: string;
  isFree: boolean;
  alreadyEnrolled: boolean;
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (alreadyEnrolled) {
    return (
      <Link
        href={`/student/courses/${courseSlug}`}
        className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-emerald-700 shadow-md transition-colors"
      >
        <CheckCircle2 className="w-4 h-4" />{' '}<T>Continue Learning</T>
      </Link>
    );
  }

  const handleEnrol = async () => {
    if (!isLoggedIn) {
      router.push(`/register?next=${encodeURIComponent(`/courses/${courseSlug}`)}`);
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const res = await fetch('/api/student/enrol', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Could not enrol right now.');
        return;
      }

      if (data.redirectTo) {
        router.push(data.redirectTo);
        router.refresh();
        return;
      }

      if (data.paymentRequired) {
        setMessage(
          `Invoice ${data.invoice?.invoiceNo ?? ''} generated for ${priceDisplay}. Visit your Fees page or complete payment with Admissions to activate access.`
        );
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleEnrol}
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-colors disabled:opacity-60"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            <T>{isLoggedIn
              ? isFree
                ? 'Enrol Free Now'
                : `Enrol Now — ${priceDisplay}`
              : `Register to Enrol ${priceDisplay !== 'Free' ? `— ${priceDisplay}` : '(Free)'}`}</T>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {message && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
          <p><T>{message}</T></p>
          <Link href="/student/fees" className="font-bold underline mt-1 inline-block">
            <T>Open Student Fees &amp; Invoices →</T>
          </Link>
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
          <T>{error}</T>
        </div>
      )}
    </div>
  );
}
