import Link from 'next/link';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';

const sampleCourses = [
  {
    title: 'JEE Main Physics — Complete Course',
    slug: 'jee-main-physics-complete',
    exam: 'JEE Main',
    subject: 'Physics',
    level: 'Advanced',
    lessons: 52,
    duration: '70+ hours',
    isFree: false,
    color: 'from-brand-700 to-brand-500',
  },
  {
    title: 'NEET Biology — Cell Biology & Genetics',
    slug: 'neet-biology-cell-genetics',
    exam: 'NEET UG',
    subject: 'Biology',
    level: 'Advanced',
    lessons: 65,
    duration: '80+ hours',
    isFree: false,
    color: 'from-emerald-600 to-green-500',
  },
  {
    title: 'JEE Advanced Mathematics — Problem Solving',
    slug: 'jee-advanced-mathematics-problem-solving',
    exam: 'JEE Advanced',
    subject: 'Mathematics',
    level: 'Advanced',
    lessons: 48,
    duration: '62+ hours',
    isFree: false,
    color: 'from-violet-600 to-purple-500',
  },
];

export default function CoursesSection() {
  return (
    <section className="section-padding bg-gray-50/50" id="courses">
      <div className="container-wide">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-14">
          <div>
            <h2 className="section-title mb-4">
              Popular <span className="gradient-text">Courses</span>
            </h2>
            <p className="section-subtitle">
              Explore courses for JEE and NEET preparation.
            </p>
          </div>
          <Link href="/courses" className="btn-secondary shrink-0">
            View All Courses
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleCourses.map((course) => (
            /* Link to /courses (catalogue) to avoid "Course Not Found" when DB has no matching slug */
            <Link
              key={course.slug}
              href="/courses"
              className="card-hover group overflow-hidden"
            >
              {/* Thumbnail */}
              <div className={`h-44 bg-gradient-to-br ${course.color} relative p-6 flex flex-col justify-between overflow-hidden`}>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs px-3 py-1 rounded-full bg-white/20 text-white font-semibold backdrop-blur-sm">
                    {course.exam}
                  </span>
                  {course.isFree && (
                    <span className="text-xs px-3 py-1 rounded-full bg-emerald-400 text-white font-semibold">
                      Free
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-white/80 text-sm font-medium">{course.subject}</p>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/10" />
                <div className="absolute bottom-2 right-8 w-14 h-14 rounded-full bg-white/5" />
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-display font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors line-clamp-2">
                  {course.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />
                    {course.lessons} lessons
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                    {course.level}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <p className="text-center text-xs text-slate-500 font-medium mt-8">
          Course content shown above is for demonstration. Enrol to access full course materials.
        </p>
      </div>
    </section>
  );
}
