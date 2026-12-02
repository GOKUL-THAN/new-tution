import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import prisma from '@/lib/db';
import CoursePlayerClient from './CoursePlayerClient';

export const dynamic = 'force-dynamic';

export default async function StudentCourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const { slug } = await params;

  const course = await prisma.course.findFirst({
    where: { slug },
    include: {
      modules: {
        orderBy: { number: 'asc' },
        include: {
          lessons: {
            where: { isPublished: true },
            orderBy: { number: 'asc' },
            include: {
              resources: true,
              progress: { where: { userId: user.id } },
            },
          },
        },
      },
    },
  });

  if (!course) redirect('/student/courses');

  const enrolment = await prisma.enrolment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId: course.id } },
  });

  if (!enrolment) {
    redirect(`/courses/${slug}`);
  }

  const modules = course.modules.map((m) => ({
    id: m.id,
    title: m.title,
    number: m.number,
    lessons: m.lessons.map((l) => ({
      id: l.id,
      title: l.title,
      number: l.number,
      content: l.content,
      videoUrl: l.videoUrl,
      duration: l.duration,
      completed: l.progress[0]?.completed ?? false,
      resources: l.resources,
    })),
  }));

  return (
    <div className="max-w-6xl">
      <CoursePlayerClient
        courseTitle={course.title}
        modules={modules}
        initialProgress={enrolment.progress}
      />
    </div>
  );
}
