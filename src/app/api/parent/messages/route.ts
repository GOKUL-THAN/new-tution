import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import { apiError } from '@/lib/apiAuth';
import prisma from '@/lib/db';
import { createNotification } from '@/lib/notifications';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const msgSchema = z.object({
  receiverId: z.string().min(1),
  subject: z.string().trim().min(2).max(200),
  body: z.string().trim().min(2).max(5000),
});

export async function GET() {
  try {
    const user = await requirePermission('parent:portal');

    const [messages, contacts] = await Promise.all([
      prisma.directMessage.findMany({
        where: { OR: [{ senderId: user.id }, { receiverId: user.id }] },
        include: {
          sender: { select: { id: true, firstName: true, lastName: true, role: true } },
          receiver: { select: { id: true, firstName: true, lastName: true, role: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 100,
      }),
      prisma.user.findMany({
        where: {
          status: 'ACTIVE',
          role: { in: ['TEACHER', 'MENTOR', 'ACADEMIC_ADMIN', 'SUPER_ADMIN'] },
        },
        select: { id: true, firstName: true, lastName: true, role: true },
        orderBy: { firstName: 'asc' },
      }),
    ]);

    return NextResponse.json({ messages, contacts });
  } catch (error) {
    return apiError(error, 'Failed to load messages');
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await requirePermission('parent:portal');

    const body = await request.json();
    const parsed = msgSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed' }, { status: 400 });
    }

    const message = await prisma.directMessage.create({
      data: {
        senderId: user.id,
        receiverId: parsed.data.receiverId,
        subject: parsed.data.subject,
        body: parsed.data.body,
      },
    });

    await createNotification({
      userId: parsed.data.receiverId,
      title: `New Message: ${parsed.data.subject}`,
      message: `${user.firstName} ${user.lastName} sent you a message.`,
      type: 'INFO',
      category: 'ACADEMIC',
    });

    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    return apiError(error, 'Failed to send message');
  }
}
