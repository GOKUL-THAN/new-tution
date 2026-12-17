import { T } from '@/components/site/SiteText';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GraduationCap, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { EmailLink, EmailText } from '@/components/site/SiteContact';

export const metadata: Metadata = {
  title: 'Verify Your Email',
  description: 'Verify your email address for your Global Minds Academy account.',
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function VerifyEmailPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const token = params.token;

  // If no token, show "check your email" message
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
        <div className="w-full max-w-md text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-10 justify-center">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-600 to-accent-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-gray-900"><T>Global Minds Academy</T></span>
          </Link>

          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-brand-600" />
          </div>
          <h1 className="text-2xl font-display font-bold text-gray-900 mb-3"><T>Check your email</T></h1>
          <p className="text-gray-500 mb-8">
            <T>We sent a verification link to your email address. Click the link in that email to
            activate your account.</T>
          </p>
          <p className="text-sm text-gray-400 mb-8">
            <T>Didn&apos;t receive it? Check your spam folder, or contact us at</T>{' '}
            <EmailLink className="text-brand-600 hover:underline">
              <EmailText />
            </EmailLink>
          </p>
          <Link href="/login" className="btn-primary btn-lg inline-flex">
            <T>Back to Sign In</T>
          </Link>
        </div>
      </div>
    );
  }

  // Token present — verify directly via Prisma (server component)
  // We call the API endpoint instead to keep Prisma imports clean in pages
  // and to get the redirect side-effect. The GET /api/auth/verify-email
  // already redirects to /login?verified=1 — so this page is only shown
  // when someone visits /verify-email with a token without the API redirect.
  // For full server-side verification without the redirect, we do it here:
  let verified = false;
  let errorMessage = '';

  try {
    const { default: prisma } = await import('@/lib/db');
    const user = await prisma.user.findFirst({
      where: {
        verifyToken: token,
        verifyExpiry: { gt: new Date() },
      },
      select: { id: true },
    });

    if (user) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          emailVerified: true,
          status: 'ACTIVE',
          verifyToken: null,
          verifyExpiry: null,
        },
      });
      verified = true;
    } else {
      errorMessage = 'This verification link is invalid or has expired.';
    }
  } catch {
    errorMessage = 'An error occurred. Please try again later.';
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      <div className="w-full max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-10 justify-center">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-600 to-accent-600 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-bold text-lg text-gray-900"><T>Global Minds Academy</T></span>
        </Link>

        {verified ? (
          <>
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-success-600" />
            </div>
            <h1 className="text-2xl font-display font-bold text-gray-900 mb-3"><T>Email Verified!</T></h1>
            <p className="text-gray-500 mb-8">
              <T>Your email address has been verified successfully. You can now sign in to your account.</T>
            </p>
            <Link href="/login?verified=1" className="btn-primary btn-lg inline-flex">
              <T>Sign In</T>
            </Link>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-danger-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8 text-danger-600" />
            </div>
            <h1 className="text-2xl font-display font-bold text-gray-900 mb-3"><T>Verification Failed</T></h1>
            <p className="text-gray-500 mb-8"><T>{errorMessage}</T></p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="btn-primary btn-lg inline-flex">
                <T>Contact Admissions</T>
              </Link>
              <Link href="/login" className="btn-secondary btn-lg inline-flex">
                <T>Sign In</T>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
