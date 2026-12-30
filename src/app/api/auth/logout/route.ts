import { NextRequest, NextResponse } from 'next/server';
import { recordAudit } from '@/lib/audit';
import { revokeSessionByToken, verifyToken } from '@/lib/auth';
import { LEGACY_AUTH_COOKIE, pickTokenFromGetter, resolvePortalFromContext } from '@/lib/authCookies';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const portal = resolvePortalFromContext({
    pathname: request.nextUrl.pathname,
    host: request.headers.get('x-forwarded-host') ?? request.headers.get('host'),
    referer: request.headers.get('referer'),
    portalHint: request.headers.get('x-portal') ?? request.nextUrl.searchParams.get('portal'),
  });
  const { token, cookieName } = pickTokenFromGetter((name) => request.cookies.get(name)?.value, portal);
  const decoded = token ? verifyToken(token) : null;
  if (decoded) {
    await recordAudit({ request, userId: decoded.userId, userRole: decoded.role, action: 'LOGOUT', entity: 'User', entityId: decoded.userId });
  }
  await revokeSessionByToken(token);

  const response = NextResponse.json({ message: 'Logged out successfully' });
  response.cookies.set(cookieName, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });
  if (cookieName !== LEGACY_AUTH_COOKIE && request.cookies.get(LEGACY_AUTH_COOKIE)) {
    response.cookies.set(LEGACY_AUTH_COOKIE, '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0,
      path: '/',
    });
  }
  return response;
}
