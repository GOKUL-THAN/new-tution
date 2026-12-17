import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isAdminHost } from '@/lib/adminHost';

/**
 * Next.js Middleware — host separation and Edge route protection
 *
 * Admin host (admin.example.com): serves only the admin panel, without "/admin"
 * in the address. "/users" is rendered by src/app/admin/users, and "/login" by
 * src/app/admin-login.
 *
 * Every other host: the admin pages and admin APIs do not exist (404).
 *
 * Only cookie presence is checked here. Full database-backed status and role
 * checks run inside layout server components and API routes.
 */

const PROTECTED_PREFIXES = ['/student', '/teacher', '/parent'];

/** Pages an admin needs that are shared with the main site. */
const SHARED_ADMIN_HOST_PATHS = ['/forgot-password', '/reset-password'];

function isUnder(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function redirectTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url);
}

function rewriteTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  const response = NextResponse.rewrite(url);
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

function redirectToLogin(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();
  url.pathname = '/login';
  url.search = '';
  if (pathname !== '/') url.searchParams.set('next', pathname);
  return NextResponse.redirect(url);
}

function handleAdminHost(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isUnder(pathname, '/api')) return NextResponse.next();
  if (SHARED_ADMIN_HOST_PATHS.includes(pathname)) return NextResponse.next();

  // Keep "/admin" out of the address bar.
  if (isUnder(pathname, '/admin')) {
    return redirectTo(request, pathname.slice('/admin'.length) || '/');
  }
  if (pathname === '/admin-login') return redirectTo(request, '/login');
  if (pathname === '/login') return rewriteTo(request, '/admin-login');

  if (!request.cookies.get('auth_token')?.value) return redirectToLogin(request);

  return rewriteTo(request, pathname === '/' ? '/admin' : `/admin${pathname}`);
}

function handlePublicHost(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isUnder(pathname, '/api/admin')) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  if (isUnder(pathname, '/admin') || pathname === '/admin-login') {
    // No page exists at this path, so the normal "not found" page is shown.
    return rewriteTo(request, '/_not-available');
  }

  const isProtected = PROTECTED_PREFIXES.some((prefix) => isUnder(pathname, prefix));
  if (isProtected && !request.cookies.get('auth_token')?.value) {
    return redirectToLogin(request);
  }

  return NextResponse.next();
}

export async function middleware(request: NextRequest) {
  return isAdminHost(request.headers.get('host'))
    ? handleAdminHost(request)
    : handlePublicHost(request);
}

export const config = {
  // Every page and API route; skips Next.js internals and files with an extension.
  matcher: ['/((?!_next/|.*\\.[\\w]+$).*)', '/api/:path*'],
};
