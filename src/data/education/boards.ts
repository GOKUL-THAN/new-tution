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
    classDescriptions: {
      6: 'CBSE Class 6 begins middle-stage subject learning. Work through the school’s CBSE-aligned syllabus in mathematics, science, social science, and languages, practising clear explanations as well as correct answers. Build steady revision habits for school assessments; Class 6 is not a CBSE board-examination year.',
      7: 'CBSE Class 7 builds on middle-stage concepts through the school’s prescribed subject syllabus. Practise showing mathematical methods, explaining scientific ideas, interpreting social-science material, and writing clearly in languages. Use classwork and school assessment feedback to find gaps early; external CBSE board examinations come later.',
      8: 'CBSE Class 8 consolidates the middle-stage syllabus and prepares learners for the move into secondary study in Class 9. Strengthen multi-step problem solving, subject explanations, and revision across core subjects. Focus on the school’s current syllabus and assessments rather than treating Class 8 as a board-exam year.',
      9: 'CBSE Class 9 starts the secondary curriculum and lays the subject foundation for Class 10. Follow the current CBSE syllabus, practise structured answers and subject work, and use school assessments to identify concepts that need review. Class 9 is not the external Class 10 board examination.',
      10: 'CBSE Class 10 is a board-examination year. Prepare against the current CBSE subject syllabus and examination pattern, using official sample papers and marking schemes to practise timed answers and review mistakes. Keep school internal-assessment or practical requirements in the plan where the subject includes them.',
      11: 'CBSE Class 11 begins senior-secondary study in the subject combination available at the school. Build deeper understanding in the selected subjects and keep up with practical, project, and school-assessment work where required. Science, commerce, and humanities are common routes, but each school’s actual subject options should guide the plan.',
      12: 'CBSE Class 12 completes the chosen senior-secondary subjects and leads to the Class 12 board examinations. Combine syllabus-based revision and sample-paper practice with preparation for subject-specific practicals, projects, or internal assessment. Prioritise the requirements of the student’s actual subject combination and next-step goals.',
    },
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
    classDescriptions: {
      6: 'For students placed in IB MYP Year 1, Class 6 begins inquiry-led learning across the MYP subject groups, including language and literature, sciences, mathematics, arts, and design. Connect concepts to global contexts and practise research and communication skills. Grade-to-MYP-year placement varies by school.',
      7: 'When Class 7 maps to IB MYP Year 2, students deepen learning across their MYP subject groups through investigations, evidence-based explanations, and subject-specific tasks. Build approaches to learning such as research, communication, and self-management, and use criterion-related teacher feedback to improve.',
      8: 'In an IB MYP placement, Class 8 is a chance to connect learning across subject groups using key concepts and global contexts. Develop research, collaboration, and reflection skills alongside subject knowledge; confirm the school’s MYP year because class-to-programme mapping is not universal.',
      9: 'For learners progressing through the IB MYP, Class 9 can involve more independent inquiry, interdisciplinary work, and closer attention to subject assessment criteria. Strengthen planning and evidence-based communication, and begin preparing for the Personal Project if the school’s MYP sequence places it next.',
      10: 'If Class 10 is the final year of the student’s IB MYP, complete the Personal Project and demonstrate learning through the school’s subject-group assessments. Some IB World Schools also offer optional MYP eAssessment; confirm the programme year and assessment route with the school.',
      11: 'If Class 11 is IB Diploma Programme Year 1, students select the school’s available subjects across the DP groups and usually study a mix of Higher and Standard Level courses. Start the DP core—Theory of Knowledge, the Extended Essay, and CAS—and build a manageable internal-assessment and research plan.',
      12: 'For students in IB Diploma Programme Year 2, coordinate final subject assessments with completion of Theory of Knowledge, the Extended Essay, and CAS. Practise each subject’s required examination and internal-assessment formats; the subjects, levels, and session schedule depend on the student’s school and DP choices.',
    },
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
    classDescriptions: {
      6: 'Where Class 6 is taught in Cambridge Lower Secondary, students build foundations in subjects such as English, mathematics, and science, with additional options set by the school. Lessons develop explanation, problem solving, and reflection. Cambridge stages and school class numbers do not map identically everywhere.',
      7: 'Cambridge Lower Secondary Class 7 work extends subject knowledge through investigation, problem solving, and communication. Schools may use teacher-marked Cambridge Progression Tests for Stage 7 to check understanding in core subjects; the tests are an assessment option, not a compulsory external examination.',
      8: 'As learners progress through Cambridge Lower Secondary, Class 8 consolidates core subject skills and prepares for the next Cambridge stage. If the student is completing Stage 9, the school may choose Cambridge Lower Secondary Checkpoint for external diagnostic feedback; confirm the stage and assessment with the school.',
      9: 'Cambridge IGCSE is designed mainly for learners aged 14–16, and many schools begin its courses around Class 9. If this is the first year of the school’s IGCSE sequence, follow each chosen syllabus and build subject knowledge before the end-of-course assessments. Course timing varies by school.',
      10: 'For students completing Cambridge IGCSE in Class 10, prepare against the exact syllabus and exam series entered by the school. Depending on the subject, final assessment may include written, oral, coursework, or practical components. Use the relevant Cambridge past papers and mark schemes for targeted practice.',
      11: 'If Class 11 begins Cambridge International AS & A Level study, select subjects and an AS or full A Level route from the school’s offer. Develop deeper subject understanding and independent analysis; some syllabuses allow AS to stand alone or contribute to a full A Level.',
      12: 'Class 12 may complete Cambridge International AS & A Level subjects, depending on the school’s course sequence and examination route. Plan revision around the syllabus and session entered, and prepare for subject-specific written, practical, or coursework components where required. Confirm whether the student is completing AS or full A Level.',
    },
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
  { number: 6, stage: 'Middle school', description: 'Build steady foundations in core subjects while developing reading comprehension, number sense, and scientific observation. Guided study routines help students grow their confidence and independence.', subjects: middleSchoolSubjects },
  { number: 7, stage: 'Middle school', description: 'Strengthen core concepts and practise applying ideas across subjects. Students build clearer explanations, problem-solving strategies, and consistent habits for reviewing classwork.', subjects: middleSchoolSubjects },
  { number: 8, stage: 'Middle school', description: 'Consolidate foundations and prepare for the transition to secondary-level study. More extended tasks encourage students to connect ideas, manage assignments, and explain their reasoning.', subjects: middleSchoolSubjects },
  { number: 9, stage: 'Secondary', description: 'Develop deeper subject understanding through multi-step problems, detailed explanations, and regular revision. Students begin building a sustainable plan for the increased pace of secondary study.', subjects: secondarySubjects },
  { number: 10, stage: 'Secondary', description: 'Organise learning around the school’s current syllabus and assessment requirements. Planned revision, timed practice, and feedback help students identify gaps and prepare for end-of-year examinations.', subjects: secondarySubjects },
  { number: 11, stage: 'Senior secondary', description: 'Build subject depth around the stream or programme selected with the school. Students develop stronger independent-study, practical or coursework, and subject-specific problem-solving skills.', subjects: ['English or another language', 'Stream subjects', 'Electives selected by the school'] },
  { number: 12, stage: 'Senior secondary', description: 'Consolidate final-year subject learning with focused revision, assessment practice, and time management. Students can also plan next steps with guidance from their school and teachers.', subjects: ['English or another language', 'Stream subjects', 'Electives selected by the school'] },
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
