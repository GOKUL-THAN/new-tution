import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { verifyRazorpayWebhookSignature } from '@/lib/payments';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature') || '';

    if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
      return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 });
    }

    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            order_id?: string;
          };
        };
      };
    };

    const rpOrderId = event.payload?.payment?.entity?.order_id;
    const rpPaymentId = event.payload?.payment?.entity?.id;

    if (event.event === 'payment.captured' && rpOrderId) {
      const order = await prisma.order.findFirst({ where: { providerRef: rpOrderId } });
      if (order && order.status !== 'PAID') {
        await prisma.$transaction(async (tx) => {
          let enrolmentId = order.enrolmentId;
          if (order.courseId && !enrolmentId) {
            const enrolment = await tx.enrolment.upsert({
              where: { userId_courseId: { userId: order.userId, courseId: order.courseId } },
              create: { userId: order.userId, courseId: order.courseId, status: 'ACTIVE', progress: 0 },
              update: { status: 'ACTIVE' },
            });
            enrolmentId = enrolment.id;
          }

          await tx.order.update({
            where: { id: order.id },
            data: {
              status: 'PAID',
              paymentId: rpPaymentId ?? order.paymentId,
              paidAt: new Date(),
              enrolmentId,
            },
          });

          await tx.feeInvoice.updateMany({
            where: { orderId: order.id },
            data: {
              status: 'PAID',
              paidPaise: order.amount,
              paidAt: new Date(),
              receiptNo: `RCPT-${order.orderNo.slice(-8).toUpperCase()}`,
            },
          });
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
