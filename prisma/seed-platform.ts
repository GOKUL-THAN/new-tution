import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Global Minds Academy ecosystem data...');

  // 1. Ensure all published courses have modules & lessons (no 0-lesson published courses)
  const courses = await prisma.course.findMany({
    where: { status: 'PUBLISHED' },
    include: {
      subject: true,
      modules: { include: { lessons: true } },
    },
  });

  for (const course of courses) {
    const lessonCount = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    if (lessonCount > 0) continue;

    const mod1 = await prisma.courseModule.upsert({
      where: { courseId_number: { courseId: course.id, number: 1 } },
      create: {
        courseId: course.id,
        title: 'Core Foundations & Conceptual Framework',
        number: 1,
        description: `Fundamental principles and structured problem solving for ${course.title}.`,
      },
      update: {},
    });

    const mod2 = await prisma.courseModule.upsert({
      where: { courseId_number: { courseId: course.id, number: 2 } },
      create: {
        courseId: course.id,
        title: 'Applied Practice & Examination Strategy',
        number: 2,
        description: `Timed drills, error analysis, and board/entrance pattern mastery.`,
      },
      update: {},
    });

    await prisma.lesson.createMany({
      skipDuplicates: true,
      data: [
        {
          moduleId: mod1.id,
          title: 'Course Orientation & Syllabus Map',
          slug: 'orientation-syllabus-map',
          number: 1,
          duration: 25,
          isFree: true,
          isPublished: true,
          content: `Welcome to ${course.title}.\n\nIn this introductory lesson, review the complete unit breakdown, weightage patterns, and recommended daily practice workflow (Concept Study -> Daily Practice Problems -> Error Notebook Review).`,
        },
        {
          moduleId: mod1.id,
          title: 'Core Principles & Worked Examples',
          slug: 'core-principles-worked-examples',
          number: 2,
          duration: 45,
          isFree: false,
          isPublished: true,
          content: `Key definitions, derivations, and step-by-step worked illustrations for ${course.subject?.name || 'this subject'}. Solve the accompanying chapter drill in Practice Hub right after completing this lesson.`,
        },
        {
          moduleId: mod2.id,
          title: 'High-Yield Problem Solving & Speed Techniques',
          slug: 'high-yield-problem-solving',
          number: 1,
          duration: 50,
          isFree: false,
          isPublished: true,
          content: `Multi-concept application problems, common negative-marking traps, and time-allocation strategies for timed examinations.`,
        },
      ],
    });
  }

  // 2. Seed Questions across Physics, Chemistry, Maths, Biology, English
  const adminUser = await prisma.user.findFirst({ where: { role: 'SUPER_ADMIN' } });
  const subjects = await prisma.subject.findMany();
  const subMap = new Map(subjects.map((s) => [s.slug, s.id]));

  if (adminUser) {
    const sampleQuestions = [
      {
        subjectSlug: 'physics',
        difficulty: 'EASY' as const,
        text: 'What is the SI unit of impulse?',
        explanation: 'Impulse = Force × Time = N·s (or kg·m/s), equivalent to change in linear momentum.',
        options: [
          { text: 'N·s (kg·m/s)', isCorrect: true },
          { text: 'N/m²', isCorrect: false },
          { text: 'Joule/second', isCorrect: false },
          { text: 'kg·m²/s²', isCorrect: false },
        ],
      },
      {
        subjectSlug: 'physics',
        difficulty: 'MEDIUM' as const,
        text: 'A body starts from rest with uniform acceleration of 2 m/s². Distance covered in 5 seconds is:',
        explanation: 'Using s = ut + ½at² with u = 0, a = 2, t = 5: s = 0 + 0.5 × 2 × 25 = 25 m.',
        options: [
          { text: '10 m', isCorrect: false },
          { text: '25 m', isCorrect: true },
          { text: '50 m', isCorrect: false },
          { text: '12.5 m', isCorrect: false },
        ],
      },
      {
        subjectSlug: 'chemistry',
        difficulty: 'EASY' as const,
        text: 'Which quantum number determines the shape of an atomic orbital?',
        explanation: 'The azimuthal (angular momentum) quantum number l determines orbital shape (s, p, d, f).',
        options: [
          { text: 'Principal quantum number (n)', isCorrect: false },
          { text: 'Azimuthal quantum number (l)', isCorrect: true },
          { text: 'Magnetic quantum number (m)', isCorrect: false },
          { text: 'Spin quantum number (s)', isCorrect: false },
        ],
      },
      {
        subjectSlug: 'chemistry',
        difficulty: 'MEDIUM' as const,
        text: 'What is the pH of a 0.001 M aqueous HCl solution at 25°C?',
        explanation: 'HCl is a strong acid: [H⁺] = 10⁻³ M, so pH = -log₁₀(10⁻³) = 3.',
        options: [
          { text: '1', isCorrect: false },
          { text: '2', isCorrect: false },
          { text: '3', isCorrect: true },
          { text: '11', isCorrect: false },
        ],
      },
      {
        subjectSlug: 'mathematics',
        difficulty: 'EASY' as const,
        text: 'If f(x) = x² + 3x + 2, what is f(2)?',
        explanation: 'f(2) = 2² + 3(2) + 2 = 4 + 6 + 2 = 12.',
        options: [
          { text: '10', isCorrect: false },
          { text: '12', isCorrect: true },
          { text: '8', isCorrect: false },
          { text: '14', isCorrect: false },
        ],
      },
      {
        subjectSlug: 'mathematics',
        difficulty: 'MEDIUM' as const,
        text: 'The derivative of sin(2x) with respect to x is:',
        explanation: 'By chain rule, d/dx[sin(2x)] = 2 cos(2x).',
        options: [
          { text: 'cos(2x)', isCorrect: false },
          { text: '2 cos(2x)', isCorrect: true },
          { text: '-2 cos(2x)', isCorrect: false },
          { text: '2 sin(2x)', isCorrect: false },
        ],
      },
      {
        subjectSlug: 'biology',
        difficulty: 'EASY' as const,
        text: 'Which cell organelle is primarily responsible for ATP synthesis via oxidative phosphorylation?',
        explanation: 'Mitochondria generate most cellular ATP through aerobic respiration.',
        options: [
          { text: 'Golgi apparatus', isCorrect: false },
          { text: 'Mitochondrion', isCorrect: true },
          { text: 'Lysosome', isCorrect: false },
          { text: 'Ribosome', isCorrect: false },
        ],
      },
      {
        subjectSlug: 'biology',
        difficulty: 'MEDIUM' as const,
        text: 'During DNA replication, Okazaki fragments are formed on which strand?',
        explanation: 'DNA polymerase synthesises only 5′ → 3′, forming short Okazaki fragments discontinuously on the lagging strand.',
        options: [
          { text: 'Leading strand', isCorrect: false },
          { text: 'Lagging strand', isCorrect: true },
          { text: 'Template promoter only', isCorrect: false },
          { text: 'RNA primer strand', isCorrect: false },
        ],
      },
      {
        subjectSlug: 'english',
        difficulty: 'EASY' as const,
        text: 'Choose the grammatically correct sentence:',
        explanation: 'With "Each of + plural noun", the singular verb ("is") is used.',
        options: [
          { text: 'Each of the students have submitted the form.', isCorrect: false },
          { text: 'Each of the students has submitted the form.', isCorrect: true },
          { text: 'Each of the student have submitted the form.', isCorrect: false },
          { text: 'Each of the students are submitting the form.', isCorrect: false },
        ],
      },
    ];

    const createdQIds: string[] = [];
    for (const q of sampleQuestions) {
      const existing = await prisma.question.findFirst({ where: { text: q.text } });
      if (existing) {
        createdQIds.push(existing.id);
        continue;
      }
      const created = await prisma.question.create({
        data: {
          text: q.text,
          type: 'SINGLE_MCQ',
          subjectId: subMap.get(q.subjectSlug) ?? null,
          difficulty: q.difficulty,
          marks: 4,
          negativeMarks: 1,
          explanation: q.explanation,
          authorId: adminUser.id,
          isPublished: true,
          isReviewed: true,
          options: {
            create: q.options.map((o, i) => ({
              text: o.text,
              isCorrect: o.isCorrect,
              sortOrder: i,
            })),
          },
        },
      });
      createdQIds.push(created.id);
    }

    // Ensure published tests have questions attached
    const tests = await prisma.test.findMany({ include: { _count: { select: { questions: true } } } });
    for (const t of tests) {
      if (t._count.questions === 0 && createdQIds.length > 0) {
        const sec = await prisma.testSection.upsert({
          where: { testId_number: { testId: t.id, number: 1 } },
          create: { testId: t.id, title: 'Section A — Core Questions', number: 1 },
          update: {},
        });
        for (let i = 0; i < Math.min(6, createdQIds.length); i++) {
          await prisma.testQuestion.upsert({
            where: { testId_number: { testId: t.id, number: i + 1 } },
            create: {
              testId: t.id,
              sectionId: sec.id,
              questionId: createdQIds[i],
              number: i + 1,
              marks: 4,
              negMarks: 1,
            },
            update: {},
          });
        }
        await prisma.test.update({
          where: { id: t.id },
          data: { isPublished: true, totalMarks: Math.min(6, createdQIds.length) * 4 },
        });
      }
    }
  }

  // 3. Seed Institutions for College Guide
  const institutions = [
    {
      name: 'IIT Madras',
      slug: 'iit-madras',
      type: 'ENGINEERING',
      location: 'Chennai, Tamil Nadu',
      state: 'Tamil Nadu',
      officialWebsite: 'https://www.iitm.ac.in/',
      prospectusLink: 'https://josaa.admissions.nic.in/',
      description: 'Premier Indian Institute of Technology located in Chennai, offering B.Tech, Dual Degree, and BS programmes.',
      entranceExams: ['JEE Advanced'],
      coursesOffered: ['B.Tech', 'Dual Degree', 'BS Data Science'],
      academicYear: '2026-27',
    },
    {
      name: 'NIT Tiruchirappalli (NIT Trichy)',
      slug: 'nit-trichy',
      type: 'ENGINEERING',
      location: 'Tiruchirappalli, Tamil Nadu',
      state: 'Tamil Nadu',
      officialWebsite: 'https://www.nitt.edu/',
      prospectusLink: 'https://josaa.admissions.nic.in/',
      description: 'Leading National Institute of Technology in Tamil Nadu admitting via JEE Main and JoSAA counselling.',
      entranceExams: ['JEE Main'],
      coursesOffered: ['B.Tech', 'B.Arch', 'M.Tech'],
      academicYear: '2026-27',
    },
    {
      name: 'Anna University (CEG Guindy)',
      slug: 'anna-university-ceg',
      type: 'ENGINEERING',
      location: 'Chennai, Tamil Nadu',
      state: 'Tamil Nadu',
      officialWebsite: 'https://www.annauniv.edu/',
      prospectusLink: 'https://www.tneaonline.org/',
      description: 'Premier Tamil Nadu state engineering university with admissions through TNEA counselling.',
      entranceExams: ['TNEA'],
      coursesOffered: ['B.E.', 'B.Tech', 'M.E.'],
      academicYear: '2026-27',
    },
    {
      name: 'AIIMS New Delhi',
      slug: 'aiims-new-delhi',
      type: 'MEDICAL',
      location: 'New Delhi',
      state: 'Delhi',
      officialWebsite: 'https://www.aiims.edu/',
      prospectusLink: 'https://mcc.nic.in/',
      description: 'India’s flagship medical institute admitting MBBS candidates through NEET UG and MCC counselling.',
      entranceExams: ['NEET UG'],
      coursesOffered: ['MBBS', 'B.Sc Nursing', 'MD/MS'],
      academicYear: '2026-27',
    },
    {
      name: 'Madras Medical College',
      slug: 'madras-medical-college',
      type: 'MEDICAL',
      location: 'Chennai, Tamil Nadu',
      state: 'Tamil Nadu',
      officialWebsite: 'https://mmc.tn.gov.in/',
      prospectusLink: 'https://tnmedicalselection.net/',
      description: 'Historic government medical college in Chennai admitting via NEET UG (AIQ via MCC and State Quota via TN Medical Selection).',
      entranceExams: ['NEET UG'],
      coursesOffered: ['MBBS', 'MD', 'MS'],
      academicYear: '2026-27',
    },
    {
      name: 'University of Delhi',
      slug: 'university-of-delhi',
      type: 'UNIVERSITY',
      location: 'New Delhi',
      state: 'Delhi',
      officialWebsite: 'https://www.du.ac.in/',
      prospectusLink: 'https://cuet.samarth.ac.in/',
      description: 'Central university offering undergraduate honours programmes in Science, Commerce, and Humanities via CUET UG.',
      entranceExams: ['CUET UG'],
      coursesOffered: ['B.Sc (Hons)', 'B.Com (Hons)', 'B.A. (Hons)'],
      academicYear: '2026-27',
    },
  ];

  for (const inst of institutions) {
    await prisma.institution.upsert({
      where: { slug: inst.slug },
      create: { ...inst, lastVerified: new Date() },
      update: { ...inst, lastVerified: new Date() },
    });
  }

  // 4. Seed Curricular Activities
  const activities = [
    {
      slug: 'annual-stem-science-exhibition',
      title: 'Annual STEM & Science Innovation Exhibition',
      category: 'SCIENCE_EXHIBITION',
      description: 'Students design working physics, chemistry, and environmental science models and present to faculty mentors.',
      eligibility: 'Classes 6–12',
      scheduleText: 'Monthly Prototype Lab · Saturdays 3:00 PM',
      location: 'Perumbakkam Centre',
      coordinator: 'Dr. Priya Menon',
      capacity: 40,
    },
    {
      slug: 'coding-robotics-weekend-club',
      title: 'Coding & Robotics Makers Club',
      category: 'ROBOTICS',
      description: 'Hands-on Python, microcontroller logic, and sensor automation workshops for school students.',
      eligibility: 'Classes 7–12',
      scheduleText: 'Every Saturday · 4:30 PM – 6:00 PM',
      location: 'Perumbakkam Lab / Hybrid',
      coordinator: 'Arun Karthik',
      capacity: 25,
    },
    {
      slug: 'inter-batch-debate-public-speaking',
      title: 'Debate & Public Speaking Forum',
      category: 'PUBLIC_SPEAKING',
      description: 'Build structured argumentation, stage confidence, and analytical communication through regular practice.',
      eligibility: 'Classes 6–12',
      scheduleText: 'Alternate Fridays · 5:30 PM',
      location: 'Online + Perumbakkam Hall',
      coordinator: 'Meenakshi Sundaram',
      capacity: 30,
    },
  ];

  for (const act of activities) {
    await prisma.activity.upsert({
      where: { slug: act.slug },
      create: act,
      update: act,
    });
  }

  // 5. Seed Branch, TuitionProgramme, Batch
  const branch = await prisma.branch.upsert({
    where: { slug: 'perumbakkam-chennai' },
    create: {
      name: 'Perumbakkam Main Centre',
      slug: 'perumbakkam-chennai',
      address: 'Perumbakkam Main Road, Near Bus Terminus, Chennai – 600100',
      city: 'Chennai',
      state: 'Tamil Nadu',
      phone: '+91 91500 01234',
      email: 'info@globalmindsacademy.in',
      hours: 'Mon–Sat, 7:00 AM – 8:00 PM',
    },
    update: {},
  });

  const classroom = await prisma.classroom.upsert({
    where: { branchId_name: { branchId: branch.id, name: 'Room A1 (Smart Board)' } },
    create: { branchId: branch.id, name: 'Room A1 (Smart Board)', capacity: 15, equipment: 'Interactive Display + Audio' },
    update: {},
  });

  const prog = await prisma.tuitionProgramme.upsert({
    where: { slug: 'school-tuition-classes-6-12' },
    create: {
      slug: 'school-tuition-classes-6-12',
      name: 'School Tuition Programme (CBSE / ICSE / TN State)',
      programmeType: 'SCHOOL_TUITION',
      academicLevel: 'Classes 6–12',
      eligibleClasses: ['6', '7', '8', '9', '10', '11', '12'],
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Tamil'],
      syllabusSummary: 'Board-aligned chapter instruction, weekly tests, and board paper revision.',
      duration: 'Academic Year',
      batchFormat: 'HYBRID',
      timetableSummary: 'Mon–Fri Evening Batches (4:30 PM – 7:30 PM)',
      feeAmount: 350000,
      feePeriod: 'MONTH',
      capacity: 15,
    },
    update: {},
  });

  const teacher = await prisma.teacherProfile.findFirst();
  await prisma.batch.upsert({
    where: { code: 'GMA-JEE-2026-A' },
    create: {
      name: 'JEE Main & Advanced Foundation Batch A',
      code: 'GMA-JEE-2026-A',
      programmeId: prog.id,
      branchId: branch.id,
      classroomId: classroom.id,
      teacherId: teacher?.id ?? null,
      mode: 'HYBRID',
      scheduleText: 'Mon–Fri · 5:00 PM – 7:30 PM',
      capacity: 15,
      feePaise: 500000,
      status: 'ACTIVE',
    },
    update: {},
  });

  // 6. Link demo parent -> demo student + enrol demo student in first 2 courses if none
  const demoStudent = await prisma.user.findUnique({ where: { email: 'student@demo.com' } });
  const demoParent = await prisma.user.findUnique({ where: { email: 'parent@demo.com' } });
  if (demoStudent && demoParent) {
    const sp = await prisma.studentProfile.upsert({
      where: { userId: demoStudent.id },
      create: { userId: demoStudent.id, stream: 'JEE Preparation', city: 'Chennai' },
      update: {},
    });
    const pp = await prisma.parentProfile.upsert({
      where: { userId: demoParent.id },
      create: { userId: demoParent.id },
      update: {},
    });
    await prisma.parentStudent.upsert({
      where: { parentId_studentId: { parentId: pp.id, studentId: sp.id } },
      create: { parentId: pp.id, studentId: sp.id, verified: true },
      update: { verified: true },
    });

    for (const c of courses.slice(0, 2)) {
      await prisma.enrolment.upsert({
        where: { userId_courseId: { userId: demoStudent.id, courseId: c.id } },
        create: { userId: demoStudent.id, courseId: c.id, status: 'ACTIVE', progress: 0 },
        update: {},
      });
    }
  }

  console.log('Platform ecosystem seed complete.');
}

main()
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
