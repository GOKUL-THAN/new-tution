import prisma from './db';

export async function getParentLinkedChildren(parentUserId: string) {
  const parentProfile = await prisma.parentProfile.upsert({
    where: { userId: parentUserId },
    create: { userId: parentUserId },
    update: {},
  });

  return prisma.parentStudent.findMany({
    where: { parentId: parentProfile.id },
    include: {
      student: {
        include: {
          board: { select: { name: true, shortName: true } },
          class: { select: { name: true, number: true } },
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              enrolments: {
                include: {
                  course: { select: { id: true, title: true, slug: true, level: true } },
                },
              },
              testAttempts: {
                where: { status: { in: ['SUBMITTED', 'GRADED'] } },
                include: { test: { select: { title: true, testType: true } } },
                orderBy: { submittedAt: 'desc' },
                take: 20,
              },
              assignments: {
                include: { assignment: { select: { title: true, totalMarks: true, dueDate: true } } },
                orderBy: { submittedAt: 'desc' },
                take: 20,
              },
              diagnosticReports: {
                orderBy: { createdAt: 'desc' },
                take: 5,
              },
            },
          },
          attendances: {
            orderBy: { date: 'desc' },
            take: 50,
          },
          batchStudents: {
            include: {
              batch: {
                include: {
                  timetable: { orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }] },
                },
              },
            },
          },
          feeInvoices: {
            orderBy: { createdAt: 'desc' },
          },
        },
      },
    },
  });
}
