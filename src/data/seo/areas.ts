import type { Faq } from '@/lib/seo';

/**
 * Local pages are written only for the areas where a dedicated page adds something a student or parent
 * can use. Travel times are deliberately not stated: traffic on OMR and Medavakkam roads varies, and the
 * centre should confirm directions by phone.
 */
export interface AreaPage {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  context: string;
  reach: string[];
  suits: string[];
  faqs: Faq[];
}

export const AREA_PAGES: AreaPage[] = [
  {
    slug: 'perumbakkam',
    name: 'Perumbakkam',
    metaTitle: 'Tuition Centre in Perumbakkam, Chennai — CBSE, IB, IGCSE, JEE & NEET | Global Minds Academy',
    metaDescription: 'Global Minds Academy is a tuition and coaching centre on Perumbakkam Main Road, Chennai: CBSE, ICSE, TN Board, IB and IGCSE for Classes 6–12, plus JEE and NEET. Max 15 per batch.',
    h1: 'Tuition Centre in Perumbakkam, Chennai',
    lead: 'Global Minds Academy has taught from Perumbakkam since 2020. Our centre is on Perumbakkam Main Road, near the Perumbakkam bus terminus, so families in the neighbourhood can reach classes without a long commute.',
    context: 'Students in Perumbakkam attend a wide range of schools following CBSE, ICSE, Tamil Nadu State Board, Matriculation, IB and Cambridge curricula. We teach all of these under one roof, so siblings in different boards can attend the same centre.',
    reach: [
      'Centre address: Perumbakkam Main Road, near Perumbakkam Bus Terminus, Chennai 600 100.',
      'Open Monday to Saturday, 8 AM to 8 PM; Sundays by appointment.',
      'Phone and WhatsApp: see the contact details at the foot of this page.',
    ],
    suits: [
      'Morning batches (7–9 AM) before school.',
      'Evening batches (4:30–7 PM) after school.',
      'Weekend batches for students with a heavy weekday schedule.',
      'Live online classes when a student cannot attend in person.',
    ],
    faqs: [
      { q: 'Which is the best tuition centre in Perumbakkam?', a: 'Only you can judge what is best for your child, so we encourage a free demo class. What Global Minds Academy offers in Perumbakkam: CBSE, ICSE, Tamil Nadu Board, IB and IGCSE tuition for Classes 6–12, JEE and NEET coaching, batches capped at 15 students, one-to-one doubt sessions six days a week, and teaching in English and Tamil.' },
      { q: 'Where exactly is the centre?', a: 'On Perumbakkam Main Road, near Perumbakkam Bus Terminus, Chennai 600 100. Use the map link on the contact page for directions.' },
      { q: 'Are there weekend classes in Perumbakkam?', a: 'Yes. Weekend batches run alongside morning and evening batches. Ask the centre for the current weekend timetable.' },
    ],
  },
  {
    slug: 'sholinganallur',
    name: 'Sholinganallur',
    metaTitle: 'Tuition & JEE/NEET Coaching near Sholinganallur, Chennai | Global Minds Academy',
    metaDescription: 'Tuition and JEE/NEET coaching for students in Sholinganallur and OMR, taught at our Perumbakkam centre or live online. CBSE, IB, IGCSE and Tamil Nadu Board, Classes 6–12.',
    h1: 'Tuition and Coaching for Students in Sholinganallur',
    lead: 'Sholinganallur is one of the closest major neighbourhoods to our Perumbakkam centre. Students from Sholinganallur and the surrounding OMR stretch join us for school tuition and JEE or NEET preparation, and many attend online when traffic or exams make travel difficult.',
    context: 'Families on the OMR corridor often want evening or weekend batches that fit around school and activities, and a clear route to JEE and NEET. Our batch design supports both: evening batches from 4:30 PM to 7 PM, weekend batches, and live online classes for students who prefer to study from home.',
    reach: [
      'Our centre is in Perumbakkam, a neighbouring locality to Sholinganallur. Traffic varies by time of day, so please call to confirm the best route for your batch time.',
      'Students who prefer not to travel can attend live online classes.',
    ],
    suits: [
      'JEE Main and JEE Advanced aspirants (Class 11, Class 12 and dropper batches).',
      'NEET UG aspirants with Biology, Physics and Chemistry batches.',
      'CBSE, IB and IGCSE students who want subject tuition in Maths, Physics, Chemistry and Biology.',
    ],
    faqs: [
      { q: 'Is there JEE or NEET coaching near Sholinganallur?', a: 'Global Minds Academy offers JEE Main, JEE Advanced and NEET UG coaching at its Perumbakkam centre, which is a neighbouring locality, and the same batches are available as live online classes.' },
      { q: 'Can a student from Sholinganallur attend online instead?', a: 'Yes. Live online classes run alongside offline batches, so students can switch between formats.' },
      { q: 'Which boards do you teach for students in Sholinganallur schools?', a: 'CBSE, ICSE/ISC, Tamil Nadu State Board, Tamil Nadu Matriculation, IB and Cambridge IGCSE.' },
    ],
  },
  {
    slug: 'medavakkam',
    name: 'Medavakkam',
    metaTitle: 'Tuition Classes near Medavakkam, Chennai — Maths, Physics, Chemistry, Biology | Global Minds Academy',
    metaDescription: 'Maths, Physics, Chemistry and Biology tuition for students in Medavakkam and nearby areas at our Perumbakkam centre. CBSE, IB, IGCSE, JEE and NEET. Small batches, free demo class.',
    h1: 'Tuition Classes for Students in Medavakkam',
    lead: 'Medavakkam adjoins Perumbakkam, and many families look for a centre that handles school boards and competitive exams in one place. Global Minds Academy teaches Classes 6–12 across Indian and international boards, with JEE and NEET preparation for Classes 11 and 12 and droppers.',
    context: 'Students from Medavakkam can choose a morning, evening or weekend batch at our centre, or join live online classes. Each batch has no more than 15 students, and every student gets one-to-one doubt time.',
    reach: [
      'The centre is in Perumbakkam, the neighbouring locality. Please call for the best route and timing for your batch.',
      'Online live classes are available for students who prefer to study from home.',
    ],
    suits: [
      'Maths, Physics, Chemistry and Biology tuition for Classes 9–12.',
      'CBSE and Tamil Nadu State Board students preparing for board examinations.',
      'IB and IGCSE students who need exam-technique support.',
      'JEE and NEET foundation, integrated and dropper batches.',
    ],
    faqs: [
      { q: 'Where can I find Maths tuition near Medavakkam?', a: 'Global Minds Academy teaches Maths for Classes 6–12 at Perumbakkam, close to Medavakkam, with CBSE, ICSE, Tamil Nadu Board, IB and IGCSE options and live online classes.' },
      { q: 'Do you offer a trial class?', a: 'Yes. A free demo class is available; call or message the centre to book one.' },
    ],
  },
];

export const getAreaPage = (slug: string) => AREA_PAGES.find((a) => a.slug === slug);

/** Covered on the hub page only: no dedicated page, so no thin or duplicate content. */
export const OTHER_AREAS: { name: string; note: string }[] = [
  { name: 'Semmenchery', note: 'A neighbouring locality; students typically choose between an in-person batch at Perumbakkam and live online classes.' },
  { name: 'Navalur', note: 'Further along the OMR corridor; online classes are a practical option on busy days.' },
  { name: 'Thoraipakkam', note: 'On the OMR stretch towards the city; evening and weekend batches suit students who travel after school.' },
  { name: 'Pallikaranai', note: 'Students from Pallikaranai can attend at Perumbakkam or join live online classes.' },
  { name: 'Sithalapakkam', note: 'A neighbouring locality to Perumbakkam; call the centre for the best route and batch time.' },
  { name: 'Karapakkam', note: 'On the OMR stretch; evening and weekend batches, plus live online classes.' },
];
