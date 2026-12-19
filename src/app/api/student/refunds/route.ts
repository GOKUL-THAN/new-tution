import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import prisma from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const refundSchema = z.object({
  invoiceId: z.string().min(1),
  reason: z.string().trim().min(5).max(2000),
});

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'STUDENT') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const [invoices, refunds] = await Promise.all([
      prisma.feeInvoice.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.refundRequest.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return NextResponse.json({ invoices, refunds });
  } catch {
    return NextResponse.json({ error: 'Failed to load fee records' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'STUDENT') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const parsed = refundSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Valid invoice and reason are required' }, { status: 400 });
    }

    const invoice = await prisma.feeInvoice.findUnique({ where: { id: parsed.data.invoiceId } });
    if (!invoice || invoice.userId !== user.id) {
      return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    }

    const refund = await prisma.refundRequest.create({
      data: {
        userId: user.id,
        invoiceId: invoice.id,
        orderId: invoice.orderId,
        amountPaise: invoice.paidPaise > 0 ? invoice.paidPaise : invoice.amountPaise,
        reason: parsed.data.reason,
        status: 'REQUESTED',
      },
    });

    return NextResponse.json({ refund }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to submit refund request' }, { status: 500 });
  }
}
