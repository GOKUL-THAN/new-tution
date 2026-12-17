/**
 * Website content that is edited in the admin portal.
 *
 * Each section is stored in SiteConfig under "content.<key>". The defaults are
 * only shown until the section is saved for the first time.
 * To make more of the website editable, add a section here and read it with
 * getContent() — the admin editor builds its form from this list.
 */

export type ContentItem = Record<string, string>;

export interface ContentField {
  name: string;
  label: string;
  multiline?: boolean;
  /** Links must start with "/", "#", "https://", "tel:" or "mailto:". */
  link?: boolean;
}

export interface ContentSection {
  key: string;
  group: 'business' | 'home';
  /** Longest value accepted for a field (default 2000). */
  maxLength?: number;
  label: string;
  help: string;
  /** "fields" holds one set of values, "list" holds any number of them. */
  kind: 'fields' | 'list';
  fields: ContentField[];
  defaults: ContentItem[];
}

const f = (name: string, label: string, extra: Partial<ContentField> = {}): ContentField => ({ name, label, ...extra });

export const CONTENT_SECTIONS: ContentSection[] = [
  {
    key: 'contact',
    group: 'business',
    label: 'Contact details',
    help: 'Used in the header, footer, contact page, enquiry replies and chat assistant.',
    kind: 'fields',
    fields: [
      f('phone', 'Phone number'),
      f('whatsapp', 'WhatsApp number (digits with country code)'),
      f('email', 'Email address'),
      f('address', 'Street address', { multiline: true }),
      f('city', 'Area and city'),
      f('hours', 'Opening hours'),
      f('mapUrl', 'Google Maps link', { link: true }),
    ],
    defaults: [{
      phone: '+91 95974 37333',
      whatsapp: '919597437333',
      email: 'globalminds.learn@gmail.com',
      address: 'Perumbakkam Main Road, Near Perumbakkam Bus Terminus, Perumbakkam, Chennai – 600 100',
      city: 'Perumbakkam, Chennai',
      hours: 'Mon–Sat · 8 AM – 8 PM',
      mapUrl: 'https://maps.google.com/?q=Global+Minds+Academy,+Perumbakkam+Chennai',
    }],
  },
  {
    key: 'forms.interests',
    group: 'business',
    label: 'Enquiry choices',
    help: 'The "I am interested in" list on the enquiry forms.',
    kind: 'list',
    fields: [f('name', 'Choice')],
    defaults: [{ name: 'JEE Preparation' }, { name: 'NEET Preparation' }, { name: 'Olympiads' }, { name: 'JEE Main Preparation' }, { name: 'JEE Advanced Preparation' }, { name: 'NEET UG Preparation' }, { name: 'Offline Batch' }, { name: 'Online Classes' }, { name: 'Demo Class' }, { name: 'Other' }],
  },
  {
    key: 'assistant',
    group: 'business',
    label: 'Chat assistant facts',
    help: 'What the website chat assistant knows about courses, fees and timings. Keep it current.',
    kind: 'fields',
    maxLength: 8000,
    fields: [f('facts', 'Facts', { multiline: true })],
    defaults: [{ facts: `You are the friendly and knowledgeable website assistant for Global Minds Academy, an education centre in Perumbakkam, Chennai. Answer questions using only these verified facts:

LOCATION & CONTACT:
- Address: Global Minds Academy, Perumbakkam Main Road, Near Perumbakkam Bus Terminus, Perumbakkam, Chennai 600 100, Tamil Nadu, India.
- Phone/WhatsApp: +91 95974 37333 | Email: globalminds.learn@gmail.com
- Working hours: Monday to Saturday, 8 AM to 8 PM. Sundays by appointment.
- Google Maps: search "Global Minds Academy Perumbakkam Chennai" or use /contact page.

ABOUT THE ACADEMY:
- Founded in 2020 in Perumbakkam on the OMR corridor, Chennai.
- Serves 500+ students annually from Classes 6 to 12.
- 95%+ board exam pass rate. JEE and NEET selections every year.
- Bilingual teaching — English and Tamil.
- Maximum 15 students per batch.
- 1:1 doubt sessions available 6 days a week.

SCHOOL TUITION (Classes 6-12):
- Boards: CBSE (from Rs 2,500/month), ICSE/ISC (from Rs 2,800/month), TN State Board/Samacheer Kalvi (from Rs 2,000/month), TN Matriculation (from Rs 2,000/month), IB (contact for pricing), IGCSE/Cambridge (contact for pricing).
- Subjects: Mathematics, Physics, Chemistry, Biology, Science, English, Hindi, Tamil, Social Science, Accountancy, Economics, Business Studies, Computer Science.
- Formats: Offline at Perumbakkam centre + Online live classes.
- Batch timings: Morning (7-9 AM), Evening (4:30-7 PM), Weekend.

JEE PREPARATION:
- Covers JEE Main and JEE Advanced.
- Batches: Foundation Year 1 (Class 11) at Rs 5,000/month, Foundation Year 2 (Class 12) at Rs 5,500/month, 2-Year Integrated at Rs 4,800/month, Dropper Batch at Rs 6,000/month.
- Full chapter-wise syllabus: Physics (20 chapters across Class 11 & 12), Chemistry (20 chapters), Mathematics (20 chapters).
- Methodology: Concept class -> Daily DPPs -> Weekly chapter test -> Error analysis -> Full mock + rank prediction.
- Pages: /jee (overview), /jee-main (JEE Main details), /jee-advanced (JEE Advanced details).

NEET PREPARATION:
- NEET UG: Biology (90Q from 100), Physics (45Q from 50), Chemistry (45Q from 50). Total 720 marks.
- NCERT-first strategy. Biology diagram bank (200+ diagrams). PYQ analysis.
- Batches same fees as JEE: Foundation 1 Rs 5,000/month, Foundation 2 Rs 5,500/month, Dropper Rs 6,000/month.
- NEET PG information also available at /neet-pg.
- Pages: /neet (NEET UG details), /neet-pg (NEET PG information).

LANGUAGE SUBJECTS:
- Tamil: TN Board SSLC/HSC, CBSE Tamil. Classes 6-12. Curriculum includes Kambar, Bharathiyar, Thirukkural, Ilakkanam.
- English: CBSE/ICSE English Language & Literature. Classes 6-12.
- Japanese: CBSE Classes 9-12. Hiragana, Katakana, Kanji. JLPT N5/N4 pathway.
- German: CBSE Classes 9-12. A1-B1 level. DSD/Goethe certification pathway.
- French: CBSE Classes 9-12. A1-B1 level. DELF A1/A2/B1 pathway.
- Pages: /subjects/tamil, /subjects/english, /subjects/japanese, /subjects/german, /subjects/french.

ENTRANCE EXAMS (beyond JEE/NEET):
- BITSAT, VITEEE, SRMJEEE, CUET UG, CLAT, NDA, GATE, SSC, UPSC CSE, IELTS, TOEFL, SAT, IBPS, UGC NET, AFCAT, RRB NTPC, RBI Grade B, CSIR NET, and 10+ more.
- All listed at /entrance-exams with individual detail pages at /entrance-exams/[exam-slug].

ADMISSIONS:
- 4 steps: Enquiry -> Free counselling -> Choose programme -> Enrol & pay.
- Documents needed: Previous marksheet, school ID/TC, Aadhaar/DOB proof, 2 passport photos, parent contact.
- Batch intake: July (academic year), January (mid-year), March (crash course), August (dropper).
- Free demo class available — call +91 95974 37333 or use /contact.
- Merit scholarship up to 50% for 90%+ students. Sibling concession 10%. Early bird 10%.
- Page: /admissions.

KEY WEBSITE PAGES:
- /about (academy history, faculty, methodology)
- /teachers (meet the faculty)
- /batches (full schedule with timings and fees)
- /school-tuition (all boards and subjects)
- /boards (CBSE, ICSE, TN Board, IB, IGCSE pages)
- /classes/class-6 through /classes/class-12 (class-specific info)
- /subjects (all subjects including languages)
- /entrance-exams (all 25+ competitive exams)
- /college-guide (IITs, NITs, AIIMS, TN colleges, counselling guide)
- /career-paths (Engineering, Medicine, Commerce, Law, Defence pathways)
- /contact (enquiry form, map, phone, email)
- /admissions (fees, batch dates, documents needed)
- /practice (practice hub)
- /study-planner, /diagnostic-test, /results
- /privacy, /terms, /refund-policy, /cookie-policy, /accessibility
` }],
  },
  {
    key: 'home.hero',
    group: 'home',
    label: 'Home: top banner',
    help: 'The first thing visitors see.',
    kind: 'fields',
    fields: [
      f('badge', 'Small label'),
      f('titleTop', 'Headline, first line'),
      f('titleBottom', 'Headline, second line'),
      f('text', 'Introduction', { multiline: true }),
      f('chips', 'Highlights (comma separated)'),
    ],
    defaults: [{
      badge: 'Perumbakkam · Chennai · Est. 2020',
      titleTop: 'Build Skills.',
      titleBottom: 'Own the Future.',
      text: 'Expert tuition for Classes 6–12 across CBSE, IB and Cambridge IGCSE — plus dedicated JEE Main, JEE Advanced and NEET UG preparation. Taught in English and Tamil from our Perumbakkam centre.',
      chips: 'JEE Main & Advanced, NEET UG, CBSE · IB · IGCSE, 500+ students/year',
    }],
  },
  {
    key: 'home.stats',
    group: 'home',
    label: 'Home: key numbers',
    help: 'The strip under the banner. The first four also float over the banner photo.',
    kind: 'list',
    fields: [f('value', 'Number or headline'), f('sub', 'Caption')],
    defaults: [
      { value: '500+', sub: 'Students every year' },
      { value: '95%+', sub: 'Board exam pass rate' },
      { value: 'JEE & NEET', sub: 'Selections every year' },
      { value: 'Est. 2020', sub: 'Perumbakkam, Chennai' },
      { value: '3 Boards', sub: 'CBSE · IB · IGCSE' },
    ],
  },
  {
    key: 'home.programmes',
    group: 'home',
    label: 'Home: programmes',
    help: 'The large programme cards.',
    kind: 'list',
    fields: [
      f('eyebrow', 'Small label'), f('title', 'Title'), f('desc', 'Description', { multiline: true }),
      f('href', 'Page link', { link: true }), f('pills', 'Quick links, one per line as Name | /page', { multiline: true }),
      f('image', 'Photo address (images.unsplash.com or a file in the site)', { link: true }),
    ],
    defaults: [
      {
        eyebrow: 'Classes 6–12', title: 'School Tuition', href: '/school-tuition',
        desc: 'Board-aligned subject teaching for CBSE, IB and Cambridge IGCSE. Small batches of 15, taught in English and Tamil.',
        pills: 'CBSE | /boards/cbse\nIB | /boards/ib\nIGCSE | /boards/igcse',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80&auto=format&fit=crop',
      },
      {
        eyebrow: 'Engineering & Medical Entrance', title: 'JEE & NEET', href: '/entrance-exams',
        desc: 'Concept-first preparation with daily DPPs, weekly tests, full-length mocks and error analysis sessions.',
        pills: 'JEE Main | /jee-main\nJEE Advanced | /jee-advanced\nNEET UG | /neet',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80&auto=format&fit=crop',
      },
      {
        eyebrow: 'Japanese · French · German', title: 'Language Learning', href: '/languages',
        desc: 'Structured speaking, listening, reading and writing from beginner to advanced — JLPT, Goethe and DELF pathways.',
        pills: 'Japanese | /languages/japanese\nFrench | /languages/french\nGerman | /languages/german',
        image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80&auto=format&fit=crop',
      },
    ],
  },
  {
    key: 'home.stories',
    group: 'home',
    label: 'Home: student stories',
    help: 'Publish only real stories you have permission to use. Remove all to hide the section.',
    kind: 'list',
    fields: [f('name', 'Student name'), f('loc', 'Location'), f('category', 'Category'), f('badge', 'Achievement'), f('quote', 'Their words', { multiline: true })],
    defaults: [
      { name: 'Priya Rajan', loc: 'Perumbakkam, Chennai', category: 'NEET', badge: 'NEET UG 2024 — 652 marks', quote: 'The Biology sessions were exceptional — NCERT line by line, every diagram drilled. I scored 652 marks in NEET UG and got into a government medical college.' },
      { name: 'Arjun Venkatesh', loc: 'Sholinganallur, Chennai', category: 'JEE', badge: 'JEE Advanced 2024 — IIT admission', quote: 'Daily DPPs, weekly chapter tests, error analysis after every test — that cycle genuinely works. Qualified JEE Main and cleared JEE Advanced in my first attempt.' },
      { name: 'Meenakshi Sundaram', loc: 'Medavakkam, Chennai', category: 'CBSE', badge: 'CBSE Class 10 Maths — 94/100', quote: 'I was barely passing CBSE Maths. My teacher pinpointed exactly where I made errors. Three months later I scored 94/100 in my board exam.' },
    ],
  },
  {
    key: 'home.ratings',
    group: 'home',
    label: 'Home: ratings',
    help: 'Badges above the testimonials. Show only ratings you can back up; remove all to hide them.',
    kind: 'list',
    fields: [f('source', 'Source'), f('rating', 'Rating'), f('count', 'Note')],
    defaults: [
      { source: 'Google Reviews', rating: '4.9', count: '120+ reviews' },
      { source: 'Parent Feedback', rating: '4.8', count: 'Monthly surveys' },
      { source: 'Exam Preparation', rating: 'Focused', count: 'JEE & NEET support' },
    ],
  },
  {
    key: 'home.exams',
    group: 'home',
    label: 'Home: entrance exams',
    help: 'The exam tiles.',
    kind: 'list',
    fields: [f('name', 'Exam'), f('auth', 'Conducted by'), f('tag', 'Category'), f('href', 'Page link', { link: true })],
    defaults: [
      { name: 'JEE Main', auth: 'NTA', tag: 'Engineering', href: '/jee-main' },
      { name: 'JEE Advanced', auth: 'IIT', tag: 'IIT Entrance', href: '/jee-advanced' },
      { name: 'NEET UG', auth: 'NTA', tag: 'Medical', href: '/neet' },
      { name: 'BITSAT', auth: 'BITS Pilani', tag: 'Engineering', href: '/entrance-exams/bitsat' },
      { name: 'CUET UG', auth: 'NTA', tag: 'University', href: '/entrance-exams/cuet-ug' },
      { name: 'All Entrance Exams', auth: '25+ exams', tag: 'View All', href: '/entrance-exams' },
    ],
  },
  {
    key: 'home.why',
    group: 'home',
    label: 'Home: why choose us',
    help: 'The reasons shown beside the classroom photo.',
    kind: 'list',
    fields: [f('title', 'Title'), f('desc', 'Description', { multiline: true })],
    defaults: [
      { title: 'Max 15 per batch', desc: 'Every student gets direct attention, not a crowd.' },
      { title: 'Daily Practice Problems', desc: 'DPPs at three difficulty levels after every class.' },
      { title: 'Weekly chapter tests', desc: 'Timed tests every week in board / exam format.' },
      { title: 'Error analysis sessions', desc: 'Every wrong answer reviewed — not just scores.' },
      { title: 'English & Tamil', desc: 'Bilingual teaching so no student is left behind.' },
      { title: 'Flexible timings', desc: 'Morning, evening and weekend batches available.' },
    ],
  },
];

export const getSection = (key: string) => CONTENT_SECTIONS.find((section) => section.key === key);

export interface ContactDetails {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  hours: string;
  mapUrl: string;
}

export const DEFAULT_CONTACT = getSection('contact')!.defaults[0] as unknown as ContactDetails;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
export const whatsappHref = (number: string, message = "Hi, I'm interested in Global Minds Academy") =>
  `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

const SAFE_LINK = /^(\/(?!\/)|#|https:\/\/|tel:|mailto:)/;

/** Keeps only known fields as trimmed strings. Returns an error message for unsafe links. */
export function cleanContent(section: ContentSection, input: unknown): { items: ContentItem[] } | { error: string } {
  if (!Array.isArray(input) || input.length > 50) return { error: 'Invalid content.' };
  const items: ContentItem[] = [];
  for (const raw of input) {
    const item: ContentItem = {};
    for (const field of section.fields) {
      const value = String((raw as ContentItem)?.[field.name] ?? '').trim().slice(0, section.maxLength ?? 2000);
      if (field.link && value && !SAFE_LINK.test(value)) return { error: `${field.label}: use a link starting with / or https://` };
      item[field.name] = value;
    }
    if (Object.values(item).some(Boolean)) items.push(item);
  }
  if (section.kind === 'fields' && items.length !== 1) return { error: 'Fill in the fields before saving.' };
  return { items };
}
