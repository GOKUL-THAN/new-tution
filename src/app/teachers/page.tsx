import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TeachersList from '@/components/teachers/TeachersList';
import prisma from '@/lib/db';
import { GraduationCap, Star, BookOpen, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Faculty — Expert Teachers | Global Minds Academy',
  description:
    'Meet the expert faculty at Global Minds Academy, Perumbakkam Chennai — experienced teachers for CBSE, ICSE, Tamil Nadu State Board, JEE, and NEET preparation.',
};

const staticFaculty = [
  {
    id: 'static-1',
    name: 'Mr. Ramesh Kumar',
    initials: 'RK',
    qualification: 'M.Sc. Mathematics, B.Ed.',
    subjects: ['Mathematics', 'JEE Mathematics'],
    experience: '12 years — JEE & Board Mathematics',
    bio: 'Specialises in building conceptual clarity in Algebra, Calculus, and Coordinate Geometry for JEE and board exams. Known for making abstract topics accessible through real-world examples.',
    boards: ['CBSE', 'TN State Board'],
    color: 'bg-blue-700',
  },
  {
    id: 'static-2',
    name: 'Ms. Priya Menon',
    initials: 'PM',
    qualification: 'M.Sc. Physics, B.Ed.',
    subjects: ['Physics', 'JEE Physics', 'NEET Physics'],
    experience: '9 years — JEE / NEET Physics',
    bio: 'Expert in Mechanics, Electromagnetism, and Modern Physics. Her structured problem-solving approach has helped hundreds of students crack JEE and NEET. Teaches in both English and Tamil.',
    boards: ['CBSE', 'TN State Board'],
    color: 'bg-violet-700',
  },
  {
    id: 'static-3',
    name: 'Mr. Senthil Kumar',
    initials: 'SK',
    qualification: 'M.Sc. Chemistry, B.Ed.',
    subjects: ['Chemistry', 'JEE Chemistry', 'NEET Chemistry'],
    experience: '10 years — Organic & Physical Chemistry',
    bio: 'Deep expertise in Organic Chemistry mechanisms and Physical Chemistry numericals. Preferred by NEET students for his NCERT-focused revision methodology and systematic approach to reactions.',
    boards: ['CBSE', 'TN State Board'],
    color: 'bg-orange-600',
  },
  {
    id: 'static-4',
    name: 'Ms. Kavitha Nair',
    initials: 'KN',
    qualification: 'M.Sc. Biology, B.Ed.',
    subjects: ['Biology', 'NEET Biology', 'Science (Class 6–10)'],
    experience: '8 years — NEET Biology & School Science',
    bio: 'Expert in Botany and Zoology for NEET UG. Her comprehensive NCERT revision sessions and diagram-focused teaching have produced consistent 350+ scorers in Biology. Also handles Class 6–10 Science.',
    boards: ['CBSE', 'TN State Board'],
    color: 'bg-emerald-700',
  },
  {
    id: 'static-5',
    name: 'Mr. Arjun Venkatesan',
    initials: 'AV',
    qualification: 'M.A. English Literature, B.Ed.',
    subjects: ['English', 'Social Science (Class 6–10)'],
    experience: '7 years — CBSE & ICSE English',
    bio: "Specialises in CBSE and ICSE English Language and Literature. Known for improving students' essay writing, grammar, and comprehension scores through structured practice and feedback.",
    boards: ['CBSE', 'ICSE', 'TN State Board'],
    color: 'bg-rose-700',
  },
  {
    id: 'static-6',
    name: 'Ms. Deepa Suresh',
    initials: 'DS',
    qualification: 'M.Sc. Mathematics, B.Ed.',
    subjects: ['Mathematics (Class 6–10)', 'Science (Class 6–8)'],
    experience: '6 years — School tuition (Maths & Science)',
    bio: 'Builds strong Maths and Science foundations for Class 6–10 students. Patient teaching style and step-by-step explanations make her popular with students preparing for Class 10 board exams.',
    boards: ['CBSE', 'ICSE', 'TN State Board'],
    color: 'bg-teal-700',
  },
];

async function getDBTeachers() {
  try {
    return await prisma.teacherProfile.findMany({
      where: { showOnWebsite: true, isVerified: true },
      include: { user: { select: { firstName: true, lastName: true, bio: true, avatarUrl: true } } },
      orderBy: { displayOrder: 'asc' },
      take: 12,
    });
  } catch { return []; }
}

const achievements = [
  { icon: Award,         value: '500+',  label: 'Students yearly',    sub: 'Across all programmes' },
  { icon: Star,          value: '4.9/5', label: 'Average rating',     sub: 'From student feedback' },
  { icon: GraduationCap, value: '95%',   label: 'Board pass rate',    sub: 'Class 10 & 12' },
  { icon: BookOpen,      value: '12+',   label: 'Years avg experience', sub: 'Per faculty member' },
];

export default async function TeachersPage() {
  const dbTeachers = await getDBTeachers();
  const hasDBTeachers = dbTeachers.length > 0;

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-16 relative overflow-hidden border-b border-slate-200/80">
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-900 text-xs font-semibold mb-6">
                <GraduationCap className="w-4 h-4 text-blue-600" />
                Expert Faculty · Verified Qualifications
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-5 tracking-tight">
                Our <span className="text-blue-600">Faculty</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                Experienced, qualified teachers who have delivered proven results across
                CBSE, ICSE, TN State Board, JEE, and NEET. All faculty teach in both
                English and Tamil based on student preference.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white border-b border-gray-100 py-8">
          <div className="container-wide">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((a, i) => (
                <div key={i} className="text-center">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center mx-auto mb-2">
                    <a.icon className="w-5 h-5 text-brand-600" />
                  </div>
                  <p className="text-2xl font-display font-black text-brand-600">{a.value}</p>
                  <p className="font-semibold text-gray-900 text-sm">{a.label}</p>
                  <p className="text-xs text-gray-500">{a.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Faculty grid */}
        <section className="section-padding bg-gray-50">
          <div className="container-wide">
            <h2 className="section-title text-center mb-3">Meet Our Teachers</h2>
            <p className="text-gray-500 text-center mb-10">
              Every teacher at Global Minds Academy is selected for subject expertise,
              teaching experience, and student results.
            </p>

            {hasDBTeachers ? (
              <TeachersList />
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {staticFaculty.map((teacher) => (
                  <div key={teacher.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md hover:border-brand-200 transition-all">
                    <div className={`${teacher.color} px-6 py-5 flex items-center gap-4`}>
                      <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-white font-display font-black text-xl">
                        {teacher.initials}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-white text-lg">{teacher.name}</h3>
                        <p className="text-white/70 text-xs mt-0.5">{teacher.qualification}</p>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-semibold text-gray-900">{teacher.experience}</span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">{teacher.bio}</p>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {teacher.subjects.map((s) => (
                          <span key={s} className="bg-brand-50 text-brand-700 text-xs font-semibold px-2.5 py-1 rounded-full">{s}</span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {teacher.boards.map((b) => (
                          <span key={b} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">{b}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Join team CTA */}
        <section className="section-padding bg-brand-600">
          <div className="container-wide text-center">
            <h2 className="text-2xl font-display font-bold text-white mb-4">Join Our Faculty</h2>
            <p className="text-white/80 mb-6 max-w-md mx-auto">
              We are always looking for passionate teachers with proven results in CBSE, TN Board, JEE, or NEET.
              Competitive pay, flexible hours, online and offline options.
            </p>
            <Link href="/contact" className="btn bg-white text-brand-700 hover:bg-gray-50 font-bold px-8 py-3 inline-flex items-center gap-2">
              Apply to Teach
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
