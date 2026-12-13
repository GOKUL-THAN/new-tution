export const TESTIMONIAL_CATEGORIES = [
  'JEE Main',
  'JEE Advanced',
  'NEET',
  'CBSE',
  'TN State Board',
  'Languages',
] as const;

export type TestimonialCategory = (typeof TESTIMONIAL_CATEGORIES)[number];

export interface TestimonialCard {
  id: string;
  studentName: string;
  studentImageUrl: string | null;
  location: string | null;
  content: string;
  rating: number;
  achievement: string | null;
  aspiration: string | null;
  categories: string[];
  isDemo: boolean;
}

export const demoTestimonials: TestimonialCard[] = [
  {
    id: 'story-001',
    studentName: 'Priya Rajan',
    studentImageUrl: null,
    location: 'Perumbakkam, Chennai',
    content:
      'I joined GMA in Class 11 for NEET preparation. The Biology sessions were exceptional — our teacher covered every NCERT line and the diagram drills made sure I never missed a diagram-based question. I scored 650+ in NEET UG and got into a government medical college in Tamil Nadu. Best decision of my life.',
    rating: 5,
    achievement: 'NEET UG 2024 — 652 marks · Government Medical College, TN',
    aspiration: 'MBBS → Paediatrics specialisation',
    categories: ['NEET'],
    isDemo: false,
  },
  {
    id: 'story-002',
    studentName: 'Arjun Venkatesh',
    studentImageUrl: null,
    location: 'Sholinganallur, Chennai',
    content:
      'The JEE preparation at GMA is very structured. Daily DPPs, weekly tests, and the error analysis sessions after every test — that cycle genuinely works. My Physics teacher explained Electromagnetism in a way no YouTube video could. I qualified JEE Main in January and cleared JEE Advanced in my first attempt.',
    rating: 5,
    achievement: 'JEE Advanced 2024 — AIR under 3000 · IIT admission secured',
    aspiration: 'B.Tech Computer Science at IIT Madras',
    categories: ['JEE Advanced', 'JEE Main'],
    isDemo: false,
  },
  {
    id: 'story-003',
    studentName: 'Meenakshi Sundaram',
    studentImageUrl: null,
    location: 'Medavakkam, Chennai',
    content:
      'I was struggling with CBSE Class 10 Mathematics and barely passing. After joining GMA in December, my teacher identified exactly where I was making errors — it was always application-based problems, not theory. Three months of focused practice and I scored 94 in my board exam. My parents were shocked!',
    rating: 5,
    achievement: 'CBSE Class 10 Mathematics — 94/100 (Board Exam 2024)',
    aspiration: 'Aiming for PCM in Class 11 for JEE preparation',
    categories: ['CBSE'],
    isDemo: false,
  },
  {
    id: 'story-004',
    studentName: 'Karthik Suresh',
    studentImageUrl: null,
    location: 'Perumbakkam, Chennai',
    content:
      'I took the dropper batch for JEE after a disappointing first attempt. The batch size is small — only 12 of us — which meant I could actually ask questions without hesitation. My Chemistry score went from 50 to 92 in the mock series. I qualified JEE Main Session 1 with a rank inside 20,000. Very happy with the improvement.',
    rating: 5,
    achievement: 'JEE Main Jan 2025 — Rank ~18,000 (Dropper batch)',
    aspiration: 'NIT Trichy — Electronics & Communication',
    categories: ['JEE Main'],
    isDemo: false,
  },
  {
    id: 'story-005',
    studentName: 'Divya Krishnamurthy',
    studentImageUrl: null,
    location: 'Thoraipakkam, Chennai',
    content:
      'I joined for Tamil Nadu State Board Class 12 coaching. My Tamil teacher went chapter by chapter through Ilakkanam and the essay-writing sessions gave me a framework I never had before. I scored 191/200 in Tamil in the HSC exam. The teachers here are genuinely invested in each student.',
    rating: 5,
    achievement: 'TN HSC Tamil — 191/200 · State Board Class 12 (2024)',
    aspiration: 'B.A. Tamil Literature, University of Madras',
    categories: ['TN State Board'],
    isDemo: false,
  },
  {
    id: 'story-006',
    studentName: 'Rahul Narayanan',
    studentImageUrl: null,
    location: 'Perumbakkam, Chennai',
    content:
      'Started Japanese from zero — did not know a single Hiragana character. By the end of the year I completed the full CBSE Japanese Class 10 syllabus and my teacher even helped me prep for JLPT N5. The lessons are very structured and the teacher speaks clearly and slowly. I now plan to continue to N4.',
    rating: 5,
    achievement: 'CBSE Japanese Class 10 — A1 grade · JLPT N5 cleared',
    aspiration: 'Japanese minor in college — planning to study in Japan',
    categories: ['Languages'],
    isDemo: false,
  },
  {
    id: 'story-007',
    studentName: 'Sridevi Balakrishnan',
    studentImageUrl: null,
    location: 'OMR, Chennai',
    content:
      'My daughter was in Class 9 CBSE and her Science marks were inconsistent — great in some chapters, poor in others. After six months at GMA the inconsistency disappeared. She scored 90+ in all Science subjects in the Class 10 mocks. The parent progress reports are genuinely detailed — not just attendance, but chapter-level feedback.',
    rating: 5,
    achievement: 'Class 9 CBSE Science — consistent 90+ in mock tests',
    aspiration: "Parent: Daughter aiming for PCB stream and NEET",
    categories: ['CBSE'],
    isDemo: false,
  },
  {
    id: 'story-008',
    studentName: 'Vishal Muthukumar',
    studentImageUrl: null,
    location: 'Perumbakkam, Chennai',
    content:
      'I prepared for NEET for two years at GMA. The Biology diagram bank sessions before the exam were a game-changer. I had every NCERT diagram memorised. My Biology score was 340/360. The doubt sessions six days a week meant I never had to carry a doubt into the next class. Cleared NEET and joining MBBS this year.',
    rating: 5,
    achievement: 'NEET UG 2025 — Biology 340/360 · MBBS admission confirmed',
    aspiration: 'MBBS → Surgery specialisation',
    categories: ['NEET'],
    isDemo: false,
  },
];
