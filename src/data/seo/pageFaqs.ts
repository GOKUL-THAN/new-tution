import type { Faq } from '@/lib/seo';

/** FAQs for existing programme pages. Answers use only facts the academy has published. */
export const PAGE_FAQS: Record<string, Faq[]> = {
  jee: [
    { q: 'Do you offer JEE coaching near Perumbakkam and Sholinganallur?', a: 'Yes. Global Minds Academy runs JEE Main and JEE Advanced batches at its Perumbakkam centre, with live online classes as an alternative for students in Sholinganallur, Medavakkam, Navalur and nearby areas.' },
    { q: 'How is a JEE batch run?', a: 'Each topic follows a cycle of concept class, daily practice problems, a weekly chapter test and error analysis, followed by full mock tests. Batches have at most 15 students.' },
    { q: 'Are there dropper batches?', a: 'Yes. Dropper batches for JEE are available; please contact the centre for the current schedule and fees.' },
    { q: 'Can students from CBSE, IB or IGCSE join?', a: 'Yes. We teach students from CBSE, ICSE, Tamil Nadu State Board, IB and IGCSE schools. Students from IB and IGCSE schools typically need extra coverage of NCERT topics.' },
    { q: 'Can you guarantee a rank or admission?', a: 'No. Results depend on the student\'s effort, starting level and the exam itself. We promise structured teaching, regular testing and honest feedback.' },
  ],
  'jee-main': [
    { q: 'What does JEE Main preparation cover?', a: 'Physics, Chemistry and Mathematics from the Class 11 and 12 syllabus, with chapter-wise practice, timed mock tests and error analysis. Always verify the latest syllabus and pattern on the official NTA website.' },
    { q: 'When should my child start JEE Main preparation?', a: 'Most students start a structured two-year plan in Class 11, with a foundation phase from Class 9 or 10. Late starters and droppers can join a compressed plan.' },
    { q: 'Is online JEE Main coaching available from Chennai centres?', a: 'Yes. Live online classes run alongside the offline batches at Perumbakkam.' },
  ],
  'jee-advanced': [
    { q: 'Who is JEE Advanced coaching for?', a: 'Students preparing for IIT admission who want deeper problem-solving than JEE Main requires. Eligibility for JEE Advanced is set by the conducting authority; check the official brochure.' },
    { q: 'How is JEE Advanced preparation different from JEE Main?', a: 'JEE Advanced questions are usually multi-concept and require deeper analysis, so practice focuses on harder problem sets and Advanced-pattern mock tests after the Main fundamentals are secure.' },
  ],
  neet: [
    { q: 'Is there NEET coaching near Perumbakkam, Medavakkam and Sholinganallur?', a: 'Yes. Global Minds Academy runs NEET UG batches for Class 11, Class 12 and droppers at its Perumbakkam centre, with live online classes available.' },
    { q: 'What is the NEET UG exam pattern?', a: 'In recent years NEET UG has had 180 compulsory questions for 720 marks over 3 hours 20 minutes, covering Physics, Chemistry and Biology. Confirm the current pattern in the official NTA bulletin.' },
    { q: 'How do you teach Biology for NEET?', a: 'NCERT line by line, with diagram practice, chapter tests and previous-year question analysis.' },
    { q: 'Do you promise a particular NEET score or seat?', a: 'No. We do not guarantee scores, ranks or admissions. We commit to structured teaching, regular testing and feedback.' },
  ],
  olympiads: [
    { q: 'Which Olympiads do you prepare students for?', a: 'The page lists the Olympiads we coach for, including IMO, NSO, IEO and the HBCSE Olympiad pathway. Confirm the current exam calendar with each organising body.' },
    { q: 'Is Olympiad preparation useful for JEE and NEET?', a: 'Olympiad practice builds reasoning and problem-solving skills that help in later entrance exams, though it is not a substitute for covering their syllabus.' },
  ],
  'school-tuition': [
    { q: 'Which classes and boards do you teach?', a: 'Classes 6–12 across CBSE, ICSE/ISC, Tamil Nadu State Board, Tamil Nadu Matriculation, IB and Cambridge IGCSE.' },
    { q: 'What are the tuition fees?', a: 'Published starting fees are: CBSE from ₹2,500, ICSE from ₹2,800 and Tamil Nadu boards from ₹2,000 per month. IB and IGCSE fees are shared on enquiry. Please check the batches page or call the centre to confirm current fees.' },
    { q: 'Can my child attend a trial class?', a: 'Yes. A free demo class can be booked through the contact page, by phone or on WhatsApp.' },
    { q: 'What are the class timings?', a: 'Morning, evening and weekend batches run Monday to Saturday between 8 AM and 8 PM; Sundays are by appointment.' },
  ],
};

export const boardFaqs = (name: string, fromClass: number, toClass: number): Faq[] => [
  { q: `Do you offer ${name} tuition in Perumbakkam, Chennai?`, a: `Yes. Global Minds Academy teaches ${name} for Classes ${fromClass}–${toClass} at its centre on Perumbakkam Main Road, with batches of up to 15 students and live online classes.` },
  { q: `Which subjects are covered for ${name}?`, a: 'Mathematics, Physics, Chemistry, Biology, Computer Science and languages, depending on the class. Ask the centre for the subjects available in your child\'s class.' },
  { q: `What are the fees for ${name} tuition?`, a: 'Fees depend on the class and batch. Starting fees published by the academy: CBSE from ₹2,500, ICSE from ₹2,800, Tamil Nadu boards from ₹2,000 per month; IB and IGCSE on enquiry.' },
  { q: 'Can my child attend a demo class first?', a: 'Yes. Book a free demo class on the contact page or by phone or WhatsApp.' },
];
