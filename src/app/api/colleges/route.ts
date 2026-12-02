import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || undefined;

    const institutions = await prisma.institution.findMany({
      where: {
        isActive: true,
        ...(type && type !== 'ALL' ? { type } : {}),
      },
      orderBy: { name: 'asc' },
    });

    return NextResponse.json({ institutions });
  } catch {
    return NextResponse.json({ error: 'Failed to load institutions' }, { status: 500 });
  }
}
