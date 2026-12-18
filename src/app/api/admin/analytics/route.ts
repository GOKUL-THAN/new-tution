import { NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import { apiError } from '@/lib/apiAuth';
import { getAdminOverview } from '@/lib/adminAnalytics';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await requirePermission('monitoring:read');
    return NextResponse.json(await getAdminOverview());
  } catch (error) {
    return apiError(error, 'Failed to load analytics');
  }
}
