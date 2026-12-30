import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, revokeSessionByToken } from '@/lib/auth';
import { LEGACY_AUTH_COOKIE, pickTokenFromGetter, resolvePortalFromContext } from '@/lib/authCookies';
import { getPermissionsForRole } from '@/lib/rbac';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        role: user.role,
        status: user.status,
        avatarUrl: user.avatarUrl,
        permissions: getPermissionsForRole(user.role),
      },
    });
  } catch {
    return NextResponse.json({ user: null }, { status: 401 });
  }
}

export async function DELETE(request: NextRequest) {
  const portal = resolvePortalFromContext({
    pathname: request.nextUrl.pathname,
    host: request.headers.get('x-forwarded-host') ?? request.headers.get('host'),
    referer: request.headers.get('referer'),
    portalHint: request.headers.get('x-portal') ?? request.nextUrl.searchParams.get('portal'),
  });
  const { token, cookieName } = pickTokenFromGetter((name) => request.cookies.get(name)?.value, portal);
  await revokeSessionByToken(token);

  const response = NextResponse.json({ message: 'Logged out' });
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
