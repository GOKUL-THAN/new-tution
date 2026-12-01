export const TESTIMONIAL_CATEGORIES = [
  'CBSE',
  'ICSE',
  'IB',
  'IGCSE',
  'JEE Main',
  'JEE Advanced',
  'NEET',
  'Classes 6–12',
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

export const demoTestimonials: TestimonialCard[] = [
  {
    id: 'demo-cbse',
    studentName: 'Ananya R.',
    studentImageUrl: null,
    curriculum: 'CBSE',
    className: 'Class 12',
    location: 'Chennai, Tamil Nadu',
    content:
      'I use the chapter-wise practice questions after each lesson. Reviewing the explanations helps me spot which Physics topics to revisit before school tests.',
    rating: 5,
    achievement: 'Demo learning focus: CBSE Physics practice',
    aspiration: 'JEE Main aspirant',
    categories: ['CBSE', 'JEE Main', 'Classes 6–12'],
    isDemo: true,
  },
  {
    id: 'demo-icse',
    studentName: 'Kavin M.',
    studentImageUrl: null,
    curriculum: 'ICSE',
    className: 'Class 11',
    location: 'Coimbatore, Tamil Nadu',
    content:
      'The worked examples make it easier for me to review Algebra and then try the next set of questions on my own.',
    rating: 5,
    achievement: 'Demo learning focus: ICSE Mathematics',
    aspiration: 'JEE Advanced aspirant',
    categories: ['ICSE', 'JEE Advanced', 'Classes 6–12'],
    isDemo: true,
  },
  {
    id: 'demo-ib',
    studentName: 'Diya S.',
    studentImageUrl: null,
    curriculum: 'IB',
    className: 'Class 10',
    location: 'Bengaluru, Karnataka',
    content:
      'I like having a simple place to review lesson notes and practise maths at my own pace alongside schoolwork.',
    rating: 5,
    achievement: 'Demo learning focus: IB Mathematics',
    aspiration: null,
    categories: ['IB', 'Classes 6–12'],
    isDemo: true,
  },
  {
    id: 'demo-igcse',
    studentName: 'Reyansh P.',
    studentImageUrl: null,
    curriculum: 'IGCSE',
    className: 'Class 9',
    location: 'Madurai, Tamil Nadu',
    content:
      'Breaking my weekly revision into smaller goals makes it easier to balance IGCSE topics with my regular schoolwork.',
    rating: 5,
    achievement: 'Demo learning focus: weekly study planning',
    aspiration: null,
    categories: ['IGCSE', 'Classes 6–12'],
    isDemo: true,
  },
  {
    id: 'demo-neet',
    studentName: 'Meera K.',
    studentImageUrl: null,
    curriculum: 'CBSE',
    className: 'Class 12',
    location: 'Tiruchirappalli, Tamil Nadu',
    content:
      'The NCERT-based Biology practice and diagram resources give me a useful way to focus revision on the chapter I am studying.',
    rating: 5,
    achievement: 'Demo learning focus: NCERT Biology revision',
    aspiration: 'NEET aspirant',
    categories: ['CBSE', 'NEET', 'Classes 6–12'],
    isDemo: true,
  },
  {
    id: 'demo-class-6-12',
    studentName: 'Aadhav V.',
    studentImageUrl: null,
    curriculum: 'ICSE',
    className: 'Class 8',
    location: 'Salem, Tamil Nadu',
    content:
      'Short topic explanations and quick practice are useful when I want to review Science after my regular class.',
    rating: 5,
    achievement: 'Demo learning focus: Classes 6–12 Science',
    aspiration: null,
    categories: ['ICSE', 'Classes 6–12'],
    isDemo: true,
  },
];
