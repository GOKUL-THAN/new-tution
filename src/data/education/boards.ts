import { BoardInfo } from './types';

export const EDUCATION_BOARDS: BoardInfo[] = [
  {
    id: 'board-cbse',
    slug: 'cbse',
    name: 'CBSE',
    fullName: 'Central Board of Secondary Education',
    authority: 'Ministry of Education, Government of India',
    officialWebsite: 'https://www.cbse.gov.in',
    description: 'A national education board in India administering secondary and senior secondary examinations.',
    color: {
      primary: '#0E3B43',
      gradient: 'from-blue-600 via-sky-600 to-indigo-700',
      accent: '#2563EB',
      light: '#EFF6FF',
      border: 'border-blue-200',
    },
    classes: [6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'board-icse',
    slug: 'icse',
    name: 'ICSE',
    fullName: 'Indian Certificate of Secondary Education',
    authority: 'Council for the Indian School Certificate Examinations (CISCE)',
    officialWebsite: 'https://cisce.org',
    description: 'An Indian school education qualification administered by the Council for the Indian School Certificate Examinations.',
    color: {
      primary: '#0F4C5C',
      gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
      accent: '#059669',
      light: '#ECFDF5',
      border: 'border-emerald-200',
    },
    classes: [6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'board-ib',
    slug: 'ib',
    name: 'IB',
    fullName: 'International Baccalaureate',
    authority: 'International Baccalaureate Organization',
    officialWebsite: 'https://www.ibo.org',
    description: 'An international education organization offering programmes for students around the world.',
    color: {
      primary: '#0E3B43',
      gradient: 'from-violet-600 via-purple-600 to-fuchsia-700',
      accent: '#7C3AED',
      light: '#FAF5FF',
      border: 'border-purple-200',
    },
    classes: [6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'board-igcse',
    slug: 'igcse',
    name: 'IGCSE',
    fullName: 'International General Certificate of Secondary Education',
    authority: 'Cambridge Assessment International Education',
    officialWebsite: 'https://www.cambridgeinternational.org',
    description: 'An international secondary qualification administered by Cambridge Assessment International Education.',
    color: {
      primary: '#0E3B43',
      gradient: 'from-cyan-600 via-sky-600 to-blue-700',
      accent: '#0284C7',
      light: '#F0F9FF',
      border: 'border-sky-200',
    },
    classes: [6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'board-tn-state',
    slug: 'tn-state-board',
    name: 'TN State Board',
    fullName: 'Tamil Nadu State Board (Samacheer Kalvi)',
    authority: 'Tamil Nadu School Education Department',
    officialWebsite: 'https://www.tnschoolbooks.com/',
    description: 'Tamil Nadu Samacheer Kalvi (uniform school education) board — the most widely followed board in Tamil Nadu for government and many aided schools.',
    color: {
      primary: '#0F4C5C',
      gradient: 'from-teal-600 via-cyan-600 to-emerald-600',
      accent: '#0D9488',
      light: '#F0FDFA',
      border: 'border-teal-200',
    },
    classes: [6, 7, 8, 9, 10, 11, 12],
  },
  {
    id: 'board-tn-matric',
    slug: 'tn-matriculation',
    name: 'TN Matriculation',
    fullName: 'Tamil Nadu Matriculation Board',
    authority: 'Tamil Nadu Matriculation Schools Association',
    officialWebsite: 'https://www.tnmatricboard.gov.in/',
    description: 'Tamil Nadu Matriculation Board for private matriculation schools — covers Classes 6–10 with Tamil Nadu state-aligned syllabus.',
    color: {
      primary: '#78350F',
      gradient: 'from-amber-500 via-orange-500 to-yellow-600',
      accent: '#D97706',
      light: '#FFFBEB',
      border: 'border-amber-200',
    },
    classes: [6, 7, 8, 9, 10],
  },
];

export const BOARD_ALIASES: Record<string, string> = {
  isc: 'icse',
};

export function getEducationBoard(slug: string): BoardInfo | undefined {
  const normalized = BOARD_ALIASES[slug] || slug;
  return EDUCATION_BOARDS.find((board) => board.slug === normalized);
}
