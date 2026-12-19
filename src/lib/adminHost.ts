/**
 * Decides whether a request is for the admin site.
 *
 * - Set ADMIN_HOSTS (comma-separated, e.g. "admin.example.com") to allow only
 *   those hostnames.
 * - When unset, any "admin.*" hostname counts (including admin.localhost).
 *
 * Safe to import from middleware (Edge runtime).
 */
export function isAdminHost(hostHeader: string | null | undefined): boolean {
  const host = (hostHeader ?? '').trim().toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '');
  if (!host) return false;

  const configured = (process.env.ADMIN_HOSTS ?? '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  return configured.length > 0 ? configured.includes(host) : host.startsWith('admin.');
}

/**
 * Whether admin routes (/admin, /admin-login, /api/admin/*) and admin login
 * are permitted on this host.
 *
 * - Always allowed on dedicated admin hosts (admin.* or ADMIN_HOSTS).
 * - When ADMIN_HOSTS is unset, also allowed on localhost / 127.0.0.1 / *.vercel.app
 *   so preview/default deployments remain accessible, while custom domains
 *   (e.g. example.com) still require an admin.* subdomain.
 */
export function isAdminAllowedOnHost(hostHeader: string | null | undefined): boolean {
  if (isAdminHost(hostHeader)) return true;

  const configured = (process.env.ADMIN_HOSTS ?? '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  if (configured.length > 0) return false;

  const host = (hostHeader ?? '').trim().toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '');
  return host === 'localhost' || host === '127.0.0.1' || host.endsWith('.vercel.app');
}
