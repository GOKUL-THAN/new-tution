import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import { apiError } from '@/lib/apiAuth';
import { getSecurityAlerts } from '@/lib/adminAnalytics';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requirePermission('security:manage');
    const days = Math.min(90, Math.max(1, parseInt(new URL(request.url).searchParams.get('days') ?? '7', 10) || 7));
    return NextResponse.json(await getSecurityAlerts(days));
  } catch (error) {
    return apiError(error, 'Failed to load security alerts');
  }
}
