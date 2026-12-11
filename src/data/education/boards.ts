import type { BoardInfo, BoardSlug, ClassInfo, CurriculumLevel } from './types';

const middleSchoolSubjects = [
  'Mathematics',
  'Science',
  'Social Science / Humanities',
  'English',
  'Tamil, Hindi, or another second language',
  'Computer or creative subjects (school-dependent)',
];

const secondarySubjects = [
  'Mathematics',
  'Science',
  'Social Science / Humanities',
  'English',
  'Second language',
  'Skill or elective subject (school-dependent)',
];

const ALL_EDUCATION_BOARDS: BoardInfo[] = [
  {
    slug: 'cbse',
    name: 'CBSE',
    menuName: 'CBSE Board',
    fullName: 'Central Board of Secondary Education',
    curriculum: 'National curriculum',
    description:
      'CBSE builds a strong national curriculum foundation through NCERT concepts, structured subject practice, and clear board-exam preparation from Classes 6 to 12.',
    classNote:
      'Classes 6-8 strengthen fundamentals, Classes 9-10 prepare students for the CBSE Board examination, and Classes 11-12 develop stream-specific depth for boards and entrance exams.',
    officialWebsite: 'https://www.cbse.gov.in/',
    classes: [6, 7, 8, 9, 10, 11, 12],
    stages: {
      middle: {
        label: 'Middle school',
        description: 'Classes 6-8 build foundations across core subjects and languages.',
        subjects: middleSchoolSubjects,
      },
      secondary: {
        label: 'Secondary school',
        description: 'Classes 9-10 deepen subject knowledge and prepare learners for the Class 10 board examination.',
        subjects: secondarySubjects,
      },
      senior: {
        label: 'Senior secondary',
        description: 'Classes 11-12 include subject combinations selected from the school catalogue.',
        subjects: ['English Core or an approved language', 'Elective subjects selected by stream'],
        streams: [
          { name: 'Science - PCM', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science / another elective'] },
          { name: 'Science - PCB', subjects: ['Physics', 'Chemistry', 'Biology', 'Physical Education / another elective'] },
          { name: 'Commerce', subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics / another elective'] },
          { name: 'Humanities', subjects: ['History', 'Geography', 'Political Science', 'Economics / other electives'] },
        ],
      },
    },
  },
  {
    slug: 'icse',
    name: 'ICSE / ISC',
    menuName: 'ICSE / ISC Board',
    fullName: 'Council for the Indian School Certificate Examinations (CISCE)',
    curriculum: 'CISCE curriculum',
    description:
      'CISCE schools follow the ICSE programme through Class 10 and the ISC programme for Classes 11-12, with a broad subject mix and school-selected electives.',
    classNote:
      'ICSE refers to the Class 10 examination; ISC refers to the senior secondary programme in Classes 11-12.',
    officialWebsite: 'https://cisce.org/',
    classes: [6, 7, 8, 9, 10, 11, 12],
    stages: {
      middle: {
        label: 'Middle school',
        description: 'Classes 6-8 introduce a broad range of languages, humanities, mathematics, and sciences.',
        subjects: ['Mathematics', 'Science', 'English Language and Literature', 'History and Civics', 'Geography', 'Second language'],
      },
      secondary: {
        label: 'ICSE secondary',
        description: 'Classes 9-10 develop subject depth and lead to the ICSE examination in Class 10.',
        subjects: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'History and Civics', 'Geography', 'Second language / electives'],
      },
      senior: {
        label: 'ISC senior secondary',
        description: 'Classes 11-12 offer school-specific subject combinations for the ISC programme.',
        subjects: ['English', 'Elective subjects selected by stream'],
        streams: [
          { name: 'Science', subjects: ['Physics', 'Chemistry', 'Mathematics and/or Biology', 'Computer Science / another elective'] },
          { name: 'Commerce', subjects: ['Commerce', 'Accounts', 'Economics', 'Mathematics / another elective'] },
          { name: 'Humanities', subjects: ['History', 'Political Science', 'Geography / Economics', 'Other school electives'] },
        ],
      },
    },
  },
  {
    slug: 'tn-state-board',
    name: 'TN State Board',
    menuName: 'TN State Board',
    fullName: 'Tamil Nadu State Board - Samacheer Kalvi',
    curriculum: 'Samacheer Kalvi',
    description:
      'Tamil Nadu State Board schools follow Samacheer Kalvi, with subject and language combinations depending on the school and medium of instruction.',
    classNote:
      'Class 10 leads to the SSLC examination. Classes 11-12 follow the Higher Secondary curriculum and school-specific groups.',
    officialWebsite: 'https://www.tnschoolbooks.com/',
    classes: [6, 7, 8, 9, 10, 11, 12],
    stages: {
      middle: {
        label: 'Middle school',
        description: 'Classes 6-8 build core skills using the Samacheer Kalvi syllabus.',
        subjects: ['Tamil / language subject', 'English', 'Mathematics', 'Science', 'Social Science'],
      },
      secondary: {
        label: 'Secondary school',
        description: 'Classes 9-10 consolidate the State Board syllabus; Class 10 is the SSLC examination year.',
        subjects: ['Tamil / language subject', 'English', 'Mathematics', 'Science', 'Social Science'],
      },
      senior: {
        label: 'Higher Secondary',
        description: 'Classes 11-12 use group-based subject combinations offered by each school.',
        subjects: ['Tamil or another language', 'English', 'Group subjects selected by the student'],
        streams: [
          { name: 'Science - Mathematics', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science / Biology'] },
          { name: 'Science - Biology', subjects: ['Physics', 'Chemistry', 'Botany', 'Zoology'] },
          { name: 'Commerce', subjects: ['Commerce', 'Accountancy', 'Economics', 'Computer Applications / Mathematics'] },
        ],
      },
    },
  },
  {
    slug: 'tn-matriculation',
    name: 'TN Matriculation',
    menuName: 'TN Matriculation',
    fullName: 'Tamil Nadu Matriculation curriculum',
    curriculum: 'Tamil Nadu Matriculation',
    description:
      'Matriculation schools in Tamil Nadu follow their applicable school curriculum through the secondary years, with language and elective options varying by school.',
    classNote:
      'This pathway is listed for Classes 6-10. For Classes 11-12, students generally continue under the Tamil Nadu Higher Secondary / State Board curriculum.',
    officialWebsite: 'https://www.tnschoolbooks.com/',
    classes: [6, 7, 8, 9, 10],
    stages: {
      middle: {
        label: 'Middle school',
        description: 'Classes 6-8 develop core skills in languages, mathematics, science, and social science.',
        subjects: ['Tamil / language subject', 'English', 'Mathematics', 'Science', 'Social Science'],
      },
      secondary: {
        label: 'Secondary school',
        description: 'Classes 9-10 build subject depth and prepare learners for the Class 10 examinations.',
        subjects: ['Tamil / language subject', 'English', 'Mathematics', 'Science', 'Social Science', 'School-selected elective'],
      },
      senior: {
        label: 'Higher Secondary transition',
        description: 'Matriculation is a Classes 6-10 pathway; Classes 11-12 are offered under the applicable Higher Secondary curriculum.',
        subjects: ['See Tamil Nadu State Board Classes 11-12 for Higher Secondary pathways'],
      },
    },
  },
  {
    slug: 'ib',
    name: 'IB',
    menuName: 'IB Board',
    fullName: 'International Baccalaureate',
    curriculum: 'International Baccalaureate',
    description:
      'IB learning develops inquiry, reflection, and real-world application through the Middle Years Programme and Diploma Programme, with personalised support for assessments and the IB core.',
    classNote:
      'Classes 6-8 align with MYP Years 1-3, Classes 9-10 with MYP Years 4-5, and Classes 11-12 with the Diploma Programme. Confirm the exact programme year with the school.',
    officialWebsite: 'https://www.ibo.org/',
    classes: [6, 7, 8, 9, 10, 11, 12],
    stages: {
      middle: {
        label: 'MYP',
        description: 'The Middle Years Programme connects subject learning with inquiry and real-world contexts.',
        subjects: ['Language and Literature', 'Language Acquisition', 'Individuals and Societies', 'Sciences', 'Mathematics', 'Arts', 'Design', 'Physical and Health Education'],
      },
      secondary: {
        label: 'MYP',
        description: 'MYP Years 4-5 continue interdisciplinary learning and may include the Personal Project.',
        subjects: ['Language and Literature', 'Language Acquisition', 'Individuals and Societies', 'Sciences', 'Mathematics', 'Arts', 'Design', 'Physical and Health Education'],
      },
      senior: {
        label: 'Diploma Programme',
        description: 'The DP combines six subject groups with the DP core; subject choices depend on the school.',
        subjects: ['Studies in Language and Literature', 'Language Acquisition', 'Individuals and Societies', 'Sciences', 'Mathematics', 'The Arts / electives', 'Theory of Knowledge, Extended Essay, and CAS'],
      },
    },
  },
  {
    slug: 'igcse',
    name: 'IGCSE',
    menuName: 'IGCSE Board',
    fullName: 'Cambridge International curriculum',
    curriculum: 'Cambridge curriculum',
    description:
      'Cambridge programmes develop conceptual understanding and independent learning through Lower Secondary, IGCSE, and International AS & A Level pathways with subject-specific exam technique.',
    classNote:
      'Classes 6-8 commonly follow Cambridge Lower Secondary, Classes 9-10 prepare for IGCSE, and Classes 11-12 focus on AS & A Level. Confirm subject choices and exam sessions with the school.',
    officialWebsite: 'https://www.cambridgeinternational.org/',
    classes: [6, 7, 8, 9, 10, 11, 12],
    stages: {
      middle: {
        label: 'Cambridge Lower Secondary',
        description: 'Lower Secondary builds core knowledge and skills before upper-secondary subject choices.',
        subjects: ['English', 'Mathematics', 'Science', 'Global Perspectives', 'Humanities / languages', 'Digital literacy (school-dependent)'],
      },
      secondary: {
        label: 'Cambridge IGCSE',
        description: 'IGCSE learners choose from a range of subjects; the exact set depends on their school.',
        subjects: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Languages', 'Humanities / Global Perspectives', 'ICT / Computer Science'],
      },
      senior: {
        label: 'Cambridge International AS & A Level',
        description: 'Upper-secondary subject choices support different university and career pathways.',
        subjects: ['Subjects selected from the school’s AS & A Level catalogue'],
        streams: [
          { name: 'Science', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology / Computer Science'] },
          { name: 'Business and Commerce', subjects: ['Business', 'Economics', 'Accounting', 'Mathematics'] },
          { name: 'Humanities', subjects: ['History', 'Geography', 'Psychology / Sociology', 'Languages'] },
        ],
      },
    },
  },
];

export const PUBLIC_BOARD_SLUGS: BoardSlug[] = ['cbse', 'ib', 'igcse'];
export const PUBLIC_BOARD_SHORT_NAMES = ['CBSE', 'IB', 'IGCSE'] as const;
export const EDUCATION_BOARDS = ALL_EDUCATION_BOARDS.filter(({ slug }) =>
  PUBLIC_BOARD_SLUGS.includes(slug),
);

export const CLASS_INFO: ClassInfo[] = [
  { number: 6, stage: 'Middle school', description: 'Build steady foundations in core subjects, study routines, and independent learning.', subjects: middleSchoolSubjects },
  { number: 7, stage: 'Middle school', description: 'Strengthen core concepts and practise applying ideas across subjects.', subjects: middleSchoolSubjects },
  { number: 8, stage: 'Middle school', description: 'Consolidate foundations and prepare for the transition to secondary-level study.', subjects: middleSchoolSubjects },
  { number: 9, stage: 'Secondary', description: 'Develop deeper subject understanding and consistent revision habits.', subjects: secondarySubjects },
  { number: 10, stage: 'Secondary', description: 'Organise revision and exam practice for the relevant board and school requirements.', subjects: secondarySubjects },
  { number: 11, stage: 'Senior secondary', description: 'Build subject depth around the stream or programme selected with the school.', subjects: ['English or another language', 'Stream subjects', 'Electives selected by the school'] },
  { number: 12, stage: 'Senior secondary', description: 'Balance final-year subject learning, assessments, and next-step planning.', subjects: ['English or another language', 'Stream subjects', 'Electives selected by the school'] },
];

export const CLASS_NUMBERS = CLASS_INFO.map(({ number }) => number);

export function getBoardBySlug(slug: string): BoardInfo | undefined {
  return EDUCATION_BOARDS.find((board) => board.slug === slug);
}

export function getCurriculumLevel(classNumber: number): CurriculumLevel {
  if (classNumber <= 8) return 'middle';
  if (classNumber <= 10) return 'secondary';
  return 'senior';
}

export function getClassInfo(classNumber: number): ClassInfo | undefined {
  return CLASS_INFO.find((classInfo) => classInfo.number === classNumber);
}

export function isBoardSlug(slug: string): slug is BoardSlug {
  return EDUCATION_BOARDS.some((board) => board.slug === slug);
}
