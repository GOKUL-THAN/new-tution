import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [programmes, batches, branches] = await Promise.all([
      prisma.tuitionProgramme.findMany({
        where: { isPublished: true },
        orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      }),
      prisma.batch.findMany({
        where: { status: { in: ['ACTIVE', 'UPCOMING'] } },
        include: {
          programme: { select: { name: true, slug: true } },
          branch: { select: { name: true, city: true } },
          teacher: { include: { user: { select: { firstName: true, lastName: true } } } },
          _count: { select: { students: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.branch.findMany({
        where: { isActive: true },
        include: { classrooms: true },
      }),
    ]);

    return NextResponse.json({ programmes, batches, branches });
  } catch {
    return NextResponse.json({ error: 'Failed to load tuition programmes' }, { status: 500 });
  }
}
