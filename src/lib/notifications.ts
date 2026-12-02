import prisma from './db';

export type NotificationCategory = 'ACADEMIC' | 'PAYMENT' | 'SYSTEM' | 'MARKETING';
export type NotificationType = 'INFO' | 'SUCCESS' | 'WARNING' | 'ASSIGNMENT' | 'TEST' | 'PAYMENT' | 'SYSTEM';

export interface SendNotificationInput {
  userId: string;
  title: string;
  message: string;
  type?: NotificationType;
  category?: NotificationCategory;
  link?: string;
}

export async function createNotification(input: SendNotificationInput) {
  const category = input.category ?? 'SYSTEM';
  const type = input.type ?? 'INFO';

  try {
    const pref = await prisma.notificationPreference.findUnique({
      where: {
        userId_channel_category: {
          userId: input.userId,
          channel: 'IN_APP',
          category,
        },
      },
    });

    if (pref && !pref.enabled) {
      return { delivered: false, reason: 'OPTED_OUT' as const };
    }

    const notification = await prisma.notification.create({
      data: {
        userId: input.userId,
        title: input.title,
        message: input.message,
        type,
        link: input.link,
      },
    });

    return { delivered: true, notification };
  } catch (error) {
    console.error('[NotificationService] Failed to create notification:', error);
    return { delivered: false, reason: 'ERROR' as const };
  }
}

export async function broadcastNotification(params: {
  role?: string;
  userIds?: string[];
  title: string;
  message: string;
  type?: NotificationType;
  link?: string;
}) {
  let targetIds = params.userIds ?? [];

  if (targetIds.length === 0) {
    const users = await prisma.user.findMany({
      where: {
        status: 'ACTIVE',
        ...(params.role && params.role !== 'ALL' ? { role: params.role as never } : {}),
      },
      select: { id: true },
      take: 1000,
    });
    targetIds = users.map((u) => u.id);
  }

  if (targetIds.length === 0) return { count: 0 };

  const result = await prisma.notification.createMany({
    data: targetIds.map((userId) => ({
      userId,
      title: params.title,
      message: params.message,
      type: params.type ?? 'INFO',
      link: params.link,
    })),
  });

  return { count: result.count };
}
