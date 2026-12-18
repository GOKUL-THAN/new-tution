import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import prisma from '@/lib/db';
import { createNotification } from '@/lib/notifications';
import { z } from 'zod';
import { recordAudit } from '@/lib/audit';

export const dynamic = 'force-dynamic';

const markAttendanceSchema = z.object({
  date: z.string().min(1),
  sessionName: z.string().max(150).default('Regular Session'),
  batchId: z.string().optional().nullable(),
  mode: z.enum(['ONLINE', 'OFFLINE']).default('OFFLINE'),
  records: z
    .array(
      z.object({
        studentId: z.string().min(1),
        status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']),
        notes: z.string().max(300).optional(),
      })
    )
    .min(1),
});

export async function GET() {
  try {
    await requirePermission('attendance:mark');

    const [students, recentRecords, batches] = await Promise.all([
      prisma.studentProfile.findMany({
        include: {
          user: { select: { id: true, firstName: true, lastName: true, email: true } },
        },
        orderBy: { user: { firstName: 'asc' } },
        take: 100,
      }),
      prisma.attendanceRecord.findMany({
        include: {
          student: {
            include: { user: { select: { firstName: true, lastName: true } } },
          },
          batch: { select: { name: true } },
        },
        orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
        take: 100,
      }),
      prisma.batch.findMany({
        where: { status: 'ACTIVE' },
        select: { id: true, name: true, code: true, mode: true },
        orderBy: { name: 'asc' },
      }),
    ]);

    return NextResponse.json({ students, recentRecords, batches });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    return NextResponse.json({ error: 'Failed to load attendance' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const marker = await requirePermission('attendance:mark');
    const body = await request.json();
    const parsed = markAttendanceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid attendance payload' }, { status: 400 });
    }

    const attendanceDate = new Date(parsed.data.date);
    const results = [];

    for (const rec of parsed.data.records) {
      const saved = await prisma.attendanceRecord.upsert({
        where: {
          studentId_date_sessionName: {
            studentId: rec.studentId,
            date: attendanceDate,
            sessionName: parsed.data.sessionName,
          },
        },
        create: {
          studentId: rec.studentId,
          batchId: parsed.data.batchId || null,
          date: attendanceDate,
          sessionName: parsed.data.sessionName,
          mode: parsed.data.mode,
          status: rec.status,
          markedById: marker.id,
          notes: rec.notes || null,
        },
        update: {
          status: rec.status,
          mode: parsed.data.mode,
          batchId: parsed.data.batchId || null,
          markedById: marker.id,
          notes: rec.notes || null,
        },
        include: {
          student: {
            include: {
              parentLinks: {
                include: { parent: { select: { userId: true } } },
              },
            },
          },
        },
      });
      results.push(saved);

      if (rec.status === 'ABSENT') {
        for (const link of saved.student.parentLinks) {
          await createNotification({
            userId: link.parent.userId,
            title: 'Attendance Alert',
            message: `Your child was marked ABSENT for ${parsed.data.sessionName} (${parsed.data.mode}) on ${parsed.data.date}.`,
            type: 'WARNING',
            category: 'ACADEMIC',
            link: '/parent/attendance',
          });
        }
      }
    }

    const tally: Record<string, number> = {};
    for (const rec of parsed.data.records) tally[rec.status] = (tally[rec.status] ?? 0) + 1;
    await recordAudit({
      request, userId: marker.id, userRole: marker.role, action: 'MARK_ATTENDANCE', entity: 'AttendanceRecord',
      entityId: parsed.data.batchId ?? null,
      next: { date: parsed.data.date, sessionName: parsed.data.sessionName, mode: parsed.data.mode, students: results.length, summary: tally },
    });

    return NextResponse.json({ count: results.length }, { status: 201 });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: err.message }, { status: err.message === 'UNAUTHORIZED' ? 401 : 403 });
    }
    console.error('Mark attendance error:', err);
    return NextResponse.json({ error: 'Failed to mark attendance' }, { status: 500 });
  }
}
