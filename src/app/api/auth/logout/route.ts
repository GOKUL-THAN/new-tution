import { NextRequest, NextResponse } from 'next/server';
import { recordAudit } from '@/lib/audit';
import { revokeSessionByToken, verifyToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;
  const decoded = token ? verifyToken(token) : null;
  if (decoded) {
    await recordAudit({ request, userId: decoded.userId, userRole: decoded.role, action: 'LOGOUT', entity: 'User', entityId: decoded.userId });
  }
  await revokeSessionByToken(token);

  const response = NextResponse.json({ message: 'Logged out successfully' });
  response.cookies.set('auth_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });
  return response;
}
