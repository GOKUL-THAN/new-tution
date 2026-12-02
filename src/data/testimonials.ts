export const TESTIMONIAL_CATEGORIES = [
  'JEE Main',
  'JEE Advanced',
  'NEET',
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

// Student testimonials — displayed when no live approved testimonials are in the database
export const demoTestimonials: TestimonialCard[] = [
  {
    id: 'real-1',
    studentName: 'Priya S.',
    studentImageUrl: null,
    location: 'Perumbakkam, Chennai',
    content:
      'The Physics and Chemistry coaching at Global Minds Academy helped me understand difficult concepts clearly. The doubt sessions made sure I never got stuck, and I feel much more confident preparing for NEET.',
    rating: 5,
    achievement: 'Improved from 68% to 89% in Physics unit tests',
    aspiration: 'NEET aspirant',
    categories: ['NEET'],
    isDemo: false,
  },
  {
    id: 'real-2',
    studentName: 'Arjun R.',
    studentImageUrl: null,
    location: 'Chennai, Tamil Nadu',
    content:
      'I joined for JEE preparation and the structured chapter-wise practice really works. The teachers break down difficult Maths problems step by step. The mock tests are exactly like the real exam pattern.',
    rating: 5,
    achievement: 'Scored 95/100 in Maths mock test',
    aspiration: 'JEE Main aspirant',
    categories: ['JEE Main'],
    isDemo: false,
  },
  {
    id: 'real-3',
    studentName: 'Kavitha M.',
    studentImageUrl: null,
    location: 'Sholinganallur, Chennai',
    content:
      'After joining Global Minds Academy, my daughter became more confident in Science and Maths. The teachers are patient and explain concepts clearly in both Tamil and English.',
    rating: 5,
    achievement: 'Built confidence in Science and Maths',
    aspiration: null,
    categories: ['NEET'],
    isDemo: false,
  },
  {
    id: 'real-4',
    studentName: 'Karthik V.',
    studentImageUrl: null,
    location: 'OMR, Chennai',
    content:
      'The Biology revision sessions are extremely helpful for NEET. The faculty helped me revisit key concepts with different question patterns. I feel much more confident about the exam now.',
    rating: 5,
    achievement: 'Completed a full Biology revision plan',
    aspiration: 'NEET aspirant',
    categories: ['NEET'],
    isDemo: false,
  },
  {
    id: 'real-5',
    studentName: 'Deepa N.',
    studentImageUrl: null,
    location: 'Medavakkam, Chennai',
    content:
      'The study planner and daily practice kept me on track throughout the year. The teachers are always available to answer questions and reply quickly. Best decision I made for my studies.',
    rating: 5,
    achievement: 'Completed my study plan ahead of schedule',
    aspiration: 'JEE Main aspirant',
    categories: ['JEE Main'],
    isDemo: false,
  },
];