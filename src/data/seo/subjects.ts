import type { Faq } from '@/lib/seo';

export interface SubjectLevel { level: string; classes: string; focus: string; topics: string[] }

export interface SubjectPage {
  slug: string;
  name: string;
  /** Short phrase used in titles, e.g. "Maths". */
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  whoFor: string[];
  levels: SubjectLevel[];
  method: string[];
  boards: string;
  exams: { label: string; href: string; note: string }[];
  faqs: Faq[];
}

export const SUBJECT_PAGES: SubjectPage[] = [
  {
    slug: 'mathematics',
    name: 'Mathematics',
    short: 'Maths',
    metaTitle: 'Maths Tuition in Chennai (Perumbakkam, OMR) — Classes 6–12, CBSE, IB, IGCSE',
    metaDescription: 'Maths tuition for Classes 6–12 in Perumbakkam, Chennai. CBSE, ICSE, Tamil Nadu Board, IB and IGCSE Maths plus JEE Maths, in batches of up to 15 students. Free demo class.',
    h1: 'Maths Tuition in Chennai — Perumbakkam, near Sholinganallur & Medavakkam',
    lead: 'Mathematics rewards understanding over memorising, and most lost marks come from a handful of weak foundations rather than from a lack of effort. Our Maths classes at Perumbakkam start by finding those gaps, then build speed and accuracy through daily practice, weekly tests and a written error analysis after each one.',
    whoFor: [
      'Students in Classes 6–10 who want strong fundamentals and better board-exam marks.',
      'Class 11–12 students (CBSE, ISC, Tamil Nadu State Board) who need to manage calculus, algebra and coordinate geometry together.',
      'IB and Cambridge IGCSE students who want exam-technique support alongside concept clarity.',
      'JEE Main and JEE Advanced aspirants who need problem-solving depth beyond the textbook.',
    ],
    levels: [
      { level: 'Middle school', classes: 'Classes 6–8', focus: 'Number sense, fractions, algebra readiness and geometric reasoning.', topics: ['Integers, fractions and decimals', 'Ratio, proportion and percentages', 'Algebraic expressions and linear equations', 'Mensuration and basic geometry', 'Data handling'] },
      { level: 'Board foundation', classes: 'Classes 9–10', focus: 'Board-exam accuracy, presentation of steps and application questions.', topics: ['Number systems, polynomials and quadratic equations', 'Coordinate geometry and arithmetic progressions', 'Triangles, circles and constructions', 'Trigonometry and its applications', 'Mensuration, statistics and probability'] },
      { level: 'Senior school', classes: 'Classes 11–12', focus: 'Calculus, algebra and vectors, with board and entrance-exam overlap.', topics: ['Sets, relations, functions and trigonometric functions', 'Complex numbers, sequences and conic sections', 'Limits, continuity, derivatives and integrals', 'Matrices, determinants, vectors and 3D geometry', 'Probability, differential equations and linear programming'] },
    ],
    method: [
      'Concept class that explains why a method works before drilling it.',
      'Daily practice problems (DPPs) graded by difficulty.',
      'Weekly chapter test followed by a written error analysis for every student.',
      'Doubt sessions one-to-one, six days a week.',
      'Board-pattern tests with marking-scheme feedback; full mocks with rank analysis for JEE batches.',
    ],
    boards: 'CBSE, ICSE/ISC, Tamil Nadu State Board (Samacheer Kalvi), Tamil Nadu Matriculation, IB and Cambridge IGCSE.',
    exams: [
      { label: 'JEE Main coaching', href: '/jee-main', note: 'Mathematics for JEE Main' },
      { label: 'JEE Advanced coaching', href: '/jee-advanced', note: 'Advanced problem solving' },
      { label: 'CBSE tuition', href: '/boards/cbse', note: 'NCERT-aligned CBSE Maths' },
      { label: 'IGCSE tuition', href: '/boards/igcse', note: 'Cambridge IGCSE Mathematics' },
    ],
    faqs: [
      { q: 'Which is the best Maths tuition near Perumbakkam and Medavakkam?', a: 'Global Minds Academy runs Maths classes for Classes 6–12 at its centre on Perumbakkam Main Road, with batches capped at 15 students and one-to-one doubt sessions. We would encourage you to attend a free demo class and compare teaching style, batch size and test feedback with any other centre you are considering.' },
      { q: 'Do you teach Maths for IB and IGCSE as well as CBSE?', a: 'Yes. We teach CBSE, ICSE/ISC, Tamil Nadu State Board, Tamil Nadu Matriculation, IB and Cambridge IGCSE. Fees for IB and IGCSE are shared on enquiry.' },
      { q: 'My child is weak in Maths. Can they still join mid-year?', a: 'Yes. Students are first assessed to find the topics that need rebuilding, and a short bridge plan is set before they join the regular pace of the batch.' },
      { q: 'Is Maths tuition available in Tamil as well as English?', a: 'Yes. Teaching is bilingual in English and Tamil, so concepts can be explained in whichever language the student finds easiest.' },
      { q: 'Are online Maths classes available?', a: 'Yes. Live online classes run alongside the offline batches at Perumbakkam, so students in Sholinganallur, Navalur, Pallikaranai and elsewhere can choose the format that suits them.' },
    ],
  },
  {
    slug: 'physics',
    name: 'Physics',
    short: 'Physics',
    metaTitle: 'Physics Tuition in Chennai (Perumbakkam, OMR) — Classes 9–12, JEE & NEET',
    metaDescription: 'Physics tuition in Perumbakkam, Chennai for Classes 9–12 across CBSE, ICSE, Tamil Nadu Board, IB and IGCSE, with JEE and NEET Physics. Small batches, weekly tests, free demo.',
    h1: 'Physics Tuition in Chennai — Perumbakkam, near OMR & Sholinganallur',
    lead: 'Physics marks are decided by whether a student can turn a situation into the right equation. We teach the concept first, then the derivation, then graded numericals, so the same understanding serves board exams, JEE Main and NEET without relearning.',
    whoFor: [
      'Class 9–10 students who find Physics numericals and diagrams confusing.',
      'Class 11–12 students balancing board marks with JEE or NEET preparation.',
      'IB and IGCSE Physics students who need help with data-based and extended-response questions.',
      'Droppers who want a structured, test-driven revision of the whole syllabus.',
    ],
    levels: [
      { level: 'Board foundation', classes: 'Classes 9–10', focus: 'Motion, force, energy, light and electricity with clear numerical method.', topics: ['Motion, force and laws of motion', 'Gravitation, work, energy and power', 'Sound and light (reflection, refraction)', 'Electricity and magnetic effects of current', 'The human eye and sources of energy'] },
      { level: 'Class 11', classes: 'Class 11', focus: 'Mechanics and heat — the base for every later chapter.', topics: ['Units, measurement and kinematics', 'Laws of motion, work, energy and power', 'Rotational motion and gravitation', 'Properties of matter and thermodynamics', 'Kinetic theory, oscillations and waves'] },
      { level: 'Class 12', classes: 'Class 12', focus: 'Electromagnetism, optics and modern physics.', topics: ['Electrostatics and current electricity', 'Magnetism, electromagnetic induction and AC', 'Electromagnetic waves and optics', 'Dual nature of matter, atoms and nuclei', 'Semiconductor electronics'] },
    ],
    method: [
      'Concept class with a worked derivation and a physical picture for every law.',
      'Numericals taught in a fixed method: list data, choose the principle, solve, check units.',
      'Daily DPPs and a weekly chapter test with error analysis.',
      'For NEET: NCERT-line coverage and speed practice. For JEE: multi-concept problems and numerical-answer questions.',
      'Doubt sessions six days a week.',
    ],
    boards: 'CBSE, ICSE/ISC, Tamil Nadu State Board, IB and Cambridge IGCSE.',
    exams: [
      { label: 'NEET UG coaching', href: '/neet', note: 'Physics is 45 of 180 questions' },
      { label: 'JEE Main coaching', href: '/jee-main', note: 'Physics for JEE Main' },
      { label: 'Class 11 & 12 tuition', href: '/classes', note: 'Senior school programmes' },
    ],
    faqs: [
      { q: 'Do you offer Physics tuition for Class 11 and 12 near Sholinganallur?', a: 'Yes. Our Physics classes for Classes 11 and 12 run at Perumbakkam, a short ride from Sholinganallur, with morning, evening and weekend batches. Online classes are also available.' },
      { q: 'Is the same Physics class suitable for boards, JEE and NEET?', a: 'The concept teaching is shared, because the syllabus overlaps heavily. Practice then diverges: board-style written answers, JEE multi-step problems, and NEET speed and NCERT-based questions.' },
      { q: 'How do you help students who are afraid of numericals?', a: 'We use one consistent method for every numerical and increase difficulty gradually. Every weekly test is followed by an error analysis that sorts mistakes into concept, calculation or reading errors.' },
      { q: 'What is the batch size?', a: 'A maximum of 15 students per batch, so teachers can check individual working.' },
    ],
  },
  {
    slug: 'chemistry',
    name: 'Chemistry',
    short: 'Chemistry',
    metaTitle: 'Chemistry Tuition in Chennai (Perumbakkam, OMR) — Classes 9–12, JEE & NEET',
    metaDescription: 'Chemistry tuition in Perumbakkam, Chennai: Physical, Organic and Inorganic Chemistry for Classes 9–12, CBSE, ICSE, TN Board, IB, IGCSE, JEE and NEET. Small batches and weekly tests.',
    h1: 'Chemistry Tuition in Chennai — Perumbakkam, near Medavakkam & Sholinganallur',
    lead: 'Chemistry is three subjects in one — Physical, Organic and Inorganic — and each needs a different way of studying. We teach numericals as problem-solving, organic chemistry as mechanisms rather than memorised reactions, and inorganic chemistry through NCERT-first revision.',
    whoFor: [
      'Class 9–10 students building a base in atoms, reactions and carbon compounds.',
      'Class 11–12 students who find Organic Chemistry reactions hard to retain.',
      'NEET aspirants who need NCERT-line accuracy in Inorganic and Organic Chemistry.',
      'JEE aspirants who need strong Physical Chemistry numericals.',
    ],
    levels: [
      { level: 'Board foundation', classes: 'Classes 9–10', focus: 'Reaction types, acids, bases and carbon compounds.', topics: ['Matter, atoms and molecules', 'Chemical reactions and equations', 'Acids, bases and salts', 'Metals, non-metals and periodic classification', 'Carbon and its compounds'] },
      { level: 'Class 11', classes: 'Class 11', focus: 'Physical foundations and the start of Organic Chemistry.', topics: ['Mole concept and stoichiometry', 'Structure of the atom and periodic table', 'Chemical bonding and thermodynamics', 'Equilibrium and redox reactions', 'Basic organic chemistry and hydrocarbons'] },
      { level: 'Class 12', classes: 'Class 12', focus: 'Solutions to biomolecules — the highest-scoring part of boards and NEET.', topics: ['Solutions, electrochemistry and chemical kinetics', 'd- and f-block elements and coordination compounds', 'Haloalkanes, alcohols, phenols and ethers', 'Aldehydes, ketones, carboxylic acids and amines', 'Biomolecules'] },
    ],
    method: [
      'Organic chemistry taught through mechanism and reasoning, with reaction maps for revision.',
      'Physical chemistry numericals graded from direct formula use to multi-step problems.',
      'NCERT line-by-line revision for Inorganic Chemistry.',
      'Weekly test, error analysis and a revision cycle before every unit exam.',
    ],
    boards: 'CBSE, ICSE/ISC, Tamil Nadu State Board, IB and Cambridge IGCSE.',
    exams: [
      { label: 'NEET UG coaching', href: '/neet', note: 'Chemistry is 45 of 180 questions' },
      { label: 'JEE Main coaching', href: '/jee-main', note: 'Physical, Organic and Inorganic' },
      { label: 'Class 12 tuition', href: '/classes', note: 'Board-exam preparation' },
    ],
    faqs: [
      { q: 'Where can I find Chemistry tuition near Perumbakkam?', a: 'Global Minds Academy teaches Chemistry for Classes 9–12 on Perumbakkam Main Road, near the Perumbakkam bus terminus, with online classes for students who cannot travel.' },
      { q: 'How do you make Organic Chemistry easier?', a: 'We teach the electron-movement logic behind each reaction type so students can derive products instead of memorising lists, then use reaction maps and timed practice to retain them.' },
      { q: 'Is Chemistry coaching available for IB and IGCSE students?', a: 'Yes. We teach IB and Cambridge IGCSE alongside Indian boards; ask for the current schedule and fees.' },
    ],
  },
  {
    slug: 'biology',
    name: 'Biology',
    short: 'Biology',
    metaTitle: 'Biology Tuition in Chennai (Perumbakkam, OMR) — Classes 9–12 & NEET',
    metaDescription: 'Biology tuition in Perumbakkam, Chennai for Classes 9–12 and NEET UG: Botany and Zoology, NCERT-first teaching, diagram practice and weekly tests in small batches.',
    h1: 'Biology Tuition in Chennai — Perumbakkam, near Sholinganallur & Pallikaranai',
    lead: 'In NEET UG, Biology carries 90 of the 180 questions, and almost every one traces back to an NCERT line. Our Biology classes are built around NCERT mastery, labelled-diagram practice and regular testing, and the same approach works for school board exams.',
    whoFor: [
      'Class 9–10 students who want to understand, not memorise, life processes and heredity.',
      'Class 11–12 Biology students targeting top board marks.',
      'NEET UG aspirants and droppers who need systematic Botany and Zoology revision.',
      'IB and IGCSE Biology students who need help with data analysis and extended answers.',
    ],
    levels: [
      { level: 'Board foundation', classes: 'Classes 9–10', focus: 'Cells, life processes, heredity and the environment.', topics: ['Cell structure, tissues and diversity of living organisms', 'Life processes — nutrition, respiration, transport, excretion', 'Control, coordination and reproduction', 'Heredity and evolution', 'Our environment and natural resources'] },
      { level: 'Class 11', classes: 'Class 11', focus: 'Diversity, cell biology, plant and human physiology.', topics: ['Living world and biological classification', 'Plant and animal morphology and anatomy', 'Cell structure, biomolecules and cell cycle', 'Photosynthesis, respiration and plant growth', 'Human physiology — digestion, breathing, circulation, neural control'] },
      { level: 'Class 12', classes: 'Class 12', focus: 'Reproduction, genetics, biotechnology and ecology.', topics: ['Reproduction in organisms and humans', 'Principles of inheritance and molecular genetics', 'Evolution and human health', 'Biotechnology and its applications', 'Ecosystems and biodiversity'] },
    ],
    method: [
      'NCERT line-by-line reading with guided notes.',
      'A diagram bank of 200+ diagrams with labelling practice.',
      'Previous-year question analysis to see how NCERT lines are tested.',
      'Weekly test, error analysis, and spaced revision before each unit.',
    ],
    boards: 'CBSE, ICSE/ISC, Tamil Nadu State Board, IB and Cambridge IGCSE.',
    exams: [
      { label: 'NEET UG coaching', href: '/neet', note: 'Botany and Zoology' },
      { label: 'Class 11 & 12 tuition', href: '/classes', note: 'Senior school programmes' },
      { label: 'NEET preparation guide', href: '/blog/neet-preparation-strategy-class-11-12', note: 'Read the strategy' },
    ],
    faqs: [
      { q: 'Is there NEET Biology coaching near Perumbakkam and Sholinganallur?', a: 'Yes. Global Minds Academy runs NEET UG batches, including Biology, at its Perumbakkam centre, with online classes as an alternative.' },
      { q: 'How many questions does Biology carry in NEET UG?', a: 'Biology carries 90 of 180 questions (Botany and Zoology), Physics 45 and Chemistry 45, for a total of 720 marks. Always confirm the current pattern in the NTA information bulletin.' },
      { q: 'Do you cover Biology for Class 9 and 10?', a: 'Yes. Science for Classes 9–10 is taught with a Biology focus on life processes, heredity and the environment, so students enter Class 11 with a base.' },
    ],
  },
  {
    slug: 'computer-science',
    name: 'Computer Science',
    short: 'Computer Science',
    metaTitle: 'Computer Science Tuition in Chennai (Perumbakkam) — Python, SQL, Java, IGCSE & IB',
    metaDescription: 'Computer Science tuition in Perumbakkam, Chennai: Python and SQL for CBSE Classes 11–12, Computer Applications for ICSE, plus Cambridge IGCSE and IB Computer Science.',
    h1: 'Computer Science Tuition in Chennai — Perumbakkam, OMR',
    lead: 'Computer Science is learned by writing programs, not by reading about them. Our classes combine concept teaching with supervised coding practice, so students can write and debug their own code under exam conditions.',
    whoFor: [
      'CBSE Class 11–12 students taking Computer Science (Python, data structures and SQL).',
      'ICSE Class 9–10 students taking Computer Applications.',
      'Cambridge IGCSE and IB Computer Science students.',
      'Students who want a stronger programming base before engineering entrance exams.',
    ],
    levels: [
      { level: 'ICSE', classes: 'Classes 9–10', focus: 'Object-oriented programming and Computer Applications.', topics: ['Classes, objects and methods', 'Control structures and arrays', 'String handling and library classes', 'Writing programs for the practical and written paper'] },
      { level: 'CBSE senior school', classes: 'Classes 11–12', focus: 'Python, data structures and databases.', topics: ['Python fundamentals, functions and data types', 'Lists, tuples, dictionaries and file handling', 'Stacks and an introduction to data structures', 'SQL queries and database concepts', 'Computer networks and societal impacts'] },
      { level: 'Cambridge IGCSE / IB', classes: 'Grades 9–12', focus: 'Computational thinking, programming and systems.', topics: ['Algorithms, flowcharts and pseudocode', 'Programming and data representation', 'Databases and networks', 'Exam technique for structured and extended answers'] },
    ],
    method: [
      'Short concept sessions, then supervised coding on practice problems.',
      'Debugging practice with common exam errors.',
      'Written-paper practice on dry runs, output prediction and SQL.',
      'Doubt sessions and test feedback.',
    ],
    boards: 'CBSE, ICSE/ISC, Tamil Nadu State Board, IB and Cambridge IGCSE.',
    exams: [
      { label: 'CBSE tuition', href: '/boards/cbse', note: 'Computer Science (Python and SQL)' },
      { label: 'IGCSE tuition', href: '/boards/igcse', note: 'Cambridge IGCSE Computer Science' },
      { label: 'All subjects', href: '/subjects', note: 'Browse every subject' },
    ],
    faqs: [
      { q: 'Do you offer Computer Science tuition for CBSE Class 11 and 12?', a: 'Yes. Computer Science is part of our subject list. Please ask the centre for current batch availability and timings.' },
      { q: 'Can students learn Computer Science online?', a: 'Live online classes are available alongside the offline batches at Perumbakkam.' },
      { q: 'Do you teach Python or Java?', a: 'It depends on the board. CBSE Computer Science uses Python and SQL, while ICSE Computer Applications uses Java. We teach to the language your syllabus requires.' },
    ],
  },
];

export const getSubjectPage = (slug: string) => SUBJECT_PAGES.find((s) => s.slug === slug);
