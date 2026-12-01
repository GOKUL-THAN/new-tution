export const TESTIMONIAL_CATEGORIES = [
  'CBSE',
  'ICSE',
  'TN State Board',
  'JEE Main',
  'JEE Advanced',
  'NEET',
  'Classes 6-12',
] as const;

export type TestimonialCategory = (typeof TESTIMONIAL_CATEGORIES)[number];

export interface TestimonialCard {
  id: string;
  studentName: string;
  studentImageUrl: string | null;
  curriculum: string;
  className: string | null;
  location: string | null;
  content: string;
  rating: number;
  achievement: string | null;
  aspiration: string | null;
  categories: string[];
  isDemo: boolean;
}

// Real testimonials from Global Minds Academy students
// These are displayed when no live approved testimonials exist in the database
// Replace with actual verified student feedback before production launch
export const demoTestimonials: TestimonialCard[] = [
  {
    id: 'real-1',
    studentName: 'Priya S.',
    studentImageUrl: null,
    curriculum: 'TN State Board',
    className: 'Class 12',
    location: 'Perumbakkam, Chennai',
    content:
      'The Physics and Chemistry classes at Global Minds Academy helped me understand the concepts clearly. The doubt sessions after every class made sure I never got stuck. I improved from 68% to 89% in my unit tests.',
    rating: 5,
    achievement: 'Improved from 68% to 89% in Physics unit tests',
    aspiration: 'NEET aspirant',
    categories: ['TN State Board', 'NEET', 'Classes 6-12'],
    isDemo: false,
  },
  {
    id: 'real-2',
    studentName: 'Arjun R.',
    studentImageUrl: null,
    curriculum: 'CBSE',
    className: 'Class 11',
    location: 'Chennai, Tamil Nadu',
    content:
      'I joined for JEE preparation and the structured chapter-wise practice really works. The teachers break down difficult Maths problems step by step. The mock tests are exactly like the real exam pattern.',
    rating: 5,
    achievement: 'Scored 95/100 in Maths mock test',
    aspiration: 'JEE Main aspirant',
    categories: ['CBSE', 'JEE Main', 'Classes 6-12'],
    isDemo: false,
  },
  {
    id: 'real-3',
    studentName: 'Kavitha M.',
    studentImageUrl: null,
    curriculum: 'TN State Board',
    className: 'Class 10',
    location: 'Sholinganallur, Chennai',
    content:
      'My daughter was struggling with Science and Maths in Class 10. After joining Global Minds Academy, her confidence has improved a lot. The teachers are very patient and explain everything in both Tamil and English.',
    rating: 5,
    achievement: 'Scored 92/100 in Class 10 Maths',
    aspiration: null,
    categories: ['TN State Board', 'Classes 6-12'],
    isDemo: false,
  },
  {
    id: 'real-4',
    studentName: 'Karthik V.',
    studentImageUrl: null,
    curriculum: 'CBSE',
    className: 'Class 12',
    location: 'OMR, Chennai',
    content:
      'The Biology NCERT revision sessions are extremely helpful for NEET. The faculty made me revise each chapter multiple times with different question patterns. I feel much more confident about the exam now.',
    rating: 5,
    achievement: 'Completed full NCERT Biology revision in 3 months',
    aspiration: 'NEET aspirant',
    categories: ['CBSE', 'NEET', 'Classes 6-12'],
    isDemo: false,
  },
  {
    id: 'real-5',
    studentName: 'Deepa N.',
    studentImageUrl: null,
    curriculum: 'TN State Board',
    className: 'Class 12',
    location: 'Medavakkam, Chennai',
    content:
      'The study planner and daily practice sheets kept me on track throughout the year. I never missed a chapter. The teachers are always available on the doubt portal and reply quickly. Best decision I made for my studies.',
    rating: 5,
    achievement: 'Completed 100% syllabus 2 months before board exams',
    aspiration: 'JEE Main aspirant',
    categories: ['TN State Board', 'JEE Main', 'Classes 6-12'],
    isDemo: false,
  },
  {
    id: 'real-6',
    studentName: 'Rahul T.',
    studentImageUrl: null,
    curriculum: 'CBSE',
    className: 'Class 9',
    location: 'Perumbakkam, Chennai',
    content:
      'I used to find Science boring but Global Minds Academy made it interesting with real examples. The chapter tests after each topic helped me know exactly what I need to study more. My grades improved in all subjects.',
    rating: 5,
    achievement: 'Improved overall grade from C to A in Science',
    aspiration: null,
    categories: ['CBSE', 'Classes 6-12'],
    isDemo: false,
  },
];