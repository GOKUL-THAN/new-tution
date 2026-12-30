import { isAdminHost } from '@/lib/adminHost';

export type PortalKey = 'student' | 'teacher' | 'parent' | 'admin';

export const LEGACY_AUTH_COOKIE = 'auth_token';

export const PORTAL_COOKIE_NAMES: Record<PortalKey, string> = {
  student: 'auth_token_student',
  teacher: 'auth_token_teacher',
  parent: 'auth_token_parent',
  admin: 'auth_token_admin',
};

export const ALL_PORTAL_KEYS: PortalKey[] = ['student', 'teacher', 'parent', 'admin'];

export function portalForRole(role: string): PortalKey {
  if (role === 'STUDENT') return 'student';
  if (role === 'PARENT') return 'parent';
  if (role === 'TEACHER' || role === 'MENTOR') return 'teacher';
  return 'admin';
}

export function cookieNameForRole(role: string): string {
  return PORTAL_COOKIE_NAMES[portalForRole(role)];
}

function isUnder(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function portalFromPath(pathname: string | null | undefined, host?: string | null): PortalKey | null {
  if (isAdminHost(host)) return 'admin';
  if (!pathname) return null;
  if (isUnder(pathname, '/student') || isUnder(pathname, '/api/student')) return 'student';
  if (isUnder(pathname, '/teacher') || isUnder(pathname, '/api/teacher')) return 'teacher';
  if (isUnder(pathname, '/parent') || isUnder(pathname, '/api/parent')) return 'parent';
  if (isUnder(pathname, '/admin') || isUnder(pathname, '/super-admin') || isUnder(pathname, '/api/admin')) return 'admin';
  return null;
}

export function isPortalKey(value: string | null | undefined): value is PortalKey {
  return value === 'student' || value === 'teacher' || value === 'parent' || value === 'admin';
}

export function resolvePortalFromContext(params: {
  pathname?: string | null;
  host?: string | null;
  referer?: string | null;
  portalHint?: string | null;
}): PortalKey | null {
  const fromPath = portalFromPath(params.pathname, params.host);
  if (fromPath) return fromPath;

  const hint = params.portalHint?.trim().toLowerCase();
  if (isPortalKey(hint)) return hint;

  if (params.referer) {
    try {
      const refUrl = new URL(params.referer);
      const fromRef = portalFromPath(refUrl.pathname, refUrl.host);
      if (fromRef) return fromRef;
    } catch {
      // Ignore malformed referer
    }
  }
  return null;
}

export function pickTokenFromGetter(
  getCookie: (name: string) => string | undefined,
  portal: PortalKey | null
): { token: string | undefined; cookieName: string } {
  if (portal) {
    const cookieName = PORTAL_COOKIE_NAMES[portal];
    const portalToken = getCookie(cookieName);
    if (portalToken) return { token: portalToken, cookieName };
    const legacy = getCookie(LEGACY_AUTH_COOKIE);
    return { token: legacy, cookieName: legacy ? LEGACY_AUTH_COOKIE : cookieName };
  }
  for (const key of ALL_PORTAL_KEYS) {
    const name = PORTAL_COOKIE_NAMES[key];
    const value = getCookie(name);
    if (value) return { token: value, cookieName: name };
  }
  const legacy = getCookie(LEGACY_AUTH_COOKIE);
  return { token: legacy, cookieName: LEGACY_AUTH_COOKIE };
}
