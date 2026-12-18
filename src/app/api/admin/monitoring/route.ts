import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import { apiError } from '@/lib/apiAuth';
import { getStudentMonitoring, getTeacherMonitoring } from '@/lib/adminAnalytics';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    await requirePermission('monitoring:read');
    const p = new URL(request.url).searchParams;
    const query = {
      q: p.get('q')?.trim() || undefined,
      status: p.get('status') || undefined,
      filter: p.get('filter') || undefined,
      page: parseInt(p.get('page') ?? '1', 10) || 1,
      limit: parseInt(p.get('limit') ?? '25', 10) || 25,
    };
    const portal = p.get('portal') === 'teacher' ? 'teacher' : 'student';
    const data = portal === 'teacher' ? await getTeacherMonitoring(query) : await getStudentMonitoring(query);
    return NextResponse.json({ portal, ...data });
  } catch (error) {
    return apiError(error, 'Failed to load monitoring data');
  }
}
