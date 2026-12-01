import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, ExternalLink } from 'lucide-react';
import EmptyState from '@/components/ui/EmptyState';

interface PageProps {
  params: Promise<{ subjectSlug: string }>;
  searchParams: Promise<{ board?: string; class?: string }>;
}

interface CurriculumLevel {
  level: string;
  topics: string[];
}

interface SubjectInfo {
  name: string;
  icon: string;
  color: string;
  desc: string;
  curriculum?: CurriculumLevel[];
  certificationPath?: string;
  examBoards?: string[];
  officialLinks?: { label: string; url: string }[];
}

const SUBJECTS: Record<string, SubjectInfo> = {
  mathematics: {
    name: 'Mathematics',
    icon: '∑',
    color: 'from-blue-500 to-indigo-600',
    desc: 'From basic arithmetic to advanced calculus — master Mathematics at every level.',
  },
  physics: {
    name: 'Physics',
    icon: '⚛',
    color: 'from-violet-500 to-purple-600',
    desc: 'Understand the laws governing the physical world from mechanics to modern physics.',
  },
  chemistry: {
    name: 'Chemistry',
    icon: '🧪',
    color: 'from-emerald-500 to-cyan-600',
    desc: 'Explore matter, reactions, and the chemical foundations of science.',
  },
  biology: {
    name: 'Biology',
    icon: '🔬',
    color: 'from-green-500 to-emerald-600',
    desc: 'Study life sciences from cell biology to ecosystems and human physiology.',
  },
  english: {
    name: 'English',
    icon: 'Aa',
    color: 'from-sky-500 to-blue-600',
    desc: 'Build language proficiency, comprehension, and writing skills.',
  },
  science: {
    name: 'Science',
    icon: '🔭',
    color: 'from-emerald-500 to-lime-600',
    desc: 'Build a strong foundation in Physics, Chemistry, and Biology through scientific concepts, practical applications, and problem-solving.',
  },
  hindi: {
    name: 'Hindi',
    icon: 'हिं',
    color: 'from-red-500 to-orange-600',
    desc: 'Hindi language and literature for CBSE Classes 6-12 — reading, writing, grammar, comprehension, and board exam preparation in Hindi Course A and Course B.',
    examBoards: ['CBSE Hindi Course A (Classes 9-12)', 'CBSE Hindi Course B (Classes 9-12)', 'NCERT Hindi (Classes 6-8)'],
    certificationPath: 'CBSE Class 10 Hindi · CBSE Class 12 Hindi',
    curriculum: [
      {
        level: 'Classes 6-8 — Foundation',
        topics: [
          'NCERT Vasant textbook — prose and poetry reading',
          'NCERT Durva — supplementary reader with short stories',
          'Vyakaran basics — Sangya, Sarvanam, Visheshan, Kriya (noun, pronoun, adjective, verb)',
          'Varn Vichar — Hindi script, matras, and conjunct consonants',
          'Patra Lekhan (letter writing) — informal letters',
          'Anuchchhed Lekhan (paragraph writing) — 5-8 sentence paragraphs',
          'Shabda Bhandar — antonyms, synonyms, and word meanings',
          'Muhavare and Lokoktiyan — common idioms and proverbs',
        ],
      },
      {
        level: 'Classes 9-10 — Board Preparation',
        topics: [
          'NCERT Kshitij — Class 9 and 10 prose and poetry anthology',
          'NCERT Kritika — supplementary prose reader',
          'Gadya Khand (prose) — chapter questions, character analysis, theme',
          'Kavya Khand (poetry) — meaning, figure of speech, poetic devices',
          'Vyakaran — Vaky Rachna, Vaky Bhed (sentence structure and types)',
          'Rachnatmak Lekhan — Nibandh (essay writing, 150-250 words)',
          'Patra Lekhan — formal and informal letters',
          'Hindi Course A vs B — scope and question paper pattern',
          'Class 10 CBSE board paper analysis — previous year questions (5 years)',
        ],
      },
      {
        level: 'Classes 11-12 — Senior Secondary Board',
        topics: [
          'NCERT Aroh — Class 11 and 12 poetry and prose anthology',
          'NCERT Vitan — supplementary reader with longer narratives',
          'Prescribed poets — Kabir, Mirabai, Tulsi Das, Sumitranandan Pant, Mahadevi Verma',
          'Prescribed prose writers — Premchand, Jaishankar Prasad, Harivansh Rai Bachchan',
          'Practical Hindi Grammar — advanced Vyakaran for Class 12 paper',
          'Prayojanmulak Hindi — applied writing: report, notice, poster, interview',
          'Nibandh Lekhan — 300-400 word essays on current and social topics',
          'CBSE Class 12 board exam structure — section-wise analysis and time management',
          'Previous year papers (last 5 years) with full solutions',
        ],
      },
    ],
    officialLinks: [
      { label: 'NCERT Hindi Textbooks (Free PDF)', url: 'https://ncert.nic.in/textbook.php' },
      { label: 'CBSE Hindi Syllabus', url: 'https://www.cbse.gov.in/' },
    ],
  },  tamil: {
    name: 'Tamil',
    icon: 'த',
    color: 'from-orange-500 to-amber-600',
    desc: 'Classical Tamil language, literature, grammar, and board exam preparation — taught by subject specialists for TN State Board and CBSE Tamil.',
    examBoards: ['TN State Board (Samacheer Kalvi)', 'CBSE Tamil (Second Language)', 'ICSE Tamil'],
    certificationPath: 'TN Board SSLC / HSC Tamil · CBSE Class 10 & 12 Tamil · Tamil Nadu Language Proficiency Certificate',
    curriculum: [
      {
        level: 'Classes 6–8 — Foundation',
        topics: [
          'Gadya (prose) reading and comprehension from Samacheer Kalvi textbooks',
          'Padya (poetry) — basic Tamil poems and songs, recitation',
          'Tamil grammar basics — Peyar (noun), Vinai (verb), Idai Chol (preposition)',
          'Sentence construction — simple and compound sentences in Tamil',
          'Tamil script mastery — all 247 characters (12 vowels + 18 consonants + compounds)',
          'Letter writing and short essays (Katturai)',
          'Tamil moral stories (Neethi Kathaigal) — comprehension and retelling',
        ],
      },
      {
        level: 'Classes 9–10 — Literature & Board Prep',
        topics: [
          'Kambar — Ramavataram (Kamba Ramayanam) selected passages',
          'Bharathiyar poems — Sudesamitran, Panchali Sabatham (selected)',
          'Thirukkural — selected chapters with meaning and application',
          'Classical prose (Silappadhikaram — introductory passages)',
          'Advanced Tamil grammar — Ilakkanam (Nannool rules, case suffixes, sandhi)',
          'Descriptive essay writing (100–200 words)',
          'Letter writing — formal and informal formats',
          'Board exam question-answer technique for Class 10 (SSLC)',
          'Previous year papers (last 5 years, SSLC Tamil)',
        ],
      },
      {
        level: 'Classes 11–12 — Advanced Literature & HSC',
        topics: [
          'Ilakkanam (grammar) — advanced Nannool rules, Yaapilakkam (prosody)',
          'Ilakkiyam (literature) — Sangam poetry (Purananuru, Akananuru selected)',
          'Bharathidasan, Subramania Bharathi — deeper study',
          'Thirukkural — full 133 chapters, context and commentary',
          'Modern Tamil prose — short story and novel excerpts',
          'Tamil Nadu HSC exam essay writing (600-word Katturai)',
          'Translation: Tamil ↔ English exercises',
          'HSC Board previous year papers (Class 11 & 12)',
        ],
      },
    ],
    officialLinks: [
      { label: 'TN School Books (Samacheer)', url: 'https://www.tnschoolbooks.com/' },
      { label: 'TN DGE — SSLC Information', url: 'https://www.dge.tn.gov.in/' },
    ],
  },
  'social-science': {
    name: 'Social Science',
    icon: '🌍',
    color: 'from-rose-500 to-pink-600',
    desc: 'Understand history, geography, political science, and economics.',
  },
  'history-geography': {
    name: 'History & Geography',
    icon: '🌍',
    color: 'from-rose-500 to-pink-600',
    desc: 'Study historical events, places, physical landscapes, and human geography through connected concepts and map-based learning.',
  },
  'computer-science': {
    name: 'Computer Science',
    icon: '💻',
    color: 'from-indigo-500 to-violet-600',
    desc: 'Learn programming, data structures, and information technology.',
  },
  accountancy: {
    name: 'Accountancy',
    icon: '📊',
    color: 'from-amber-500 to-orange-600',
    desc: 'Master financial accounting, ledgers, and balance sheets.',
  },
  economics: {
    name: 'Economics',
    icon: '📈',
    color: 'from-sky-500 to-blue-600',
    desc: 'Explore micro and macroeconomic concepts, theory, and applications.',
  },
  'business-studies': {
    name: 'Business Studies',
    icon: '🏢',
    color: 'from-blue-500 to-cyan-600',
    desc: 'Understand business management, marketing, and commerce.',
  },
  'environmental-science': {
    name: 'Environmental Science',
    icon: '🌿',
    color: 'from-lime-500 to-green-600',
    desc: 'Learn about ecology, environment, and sustainable development.',
  },
  history: {
    name: 'History',
    icon: '📜',
    color: 'from-amber-500 to-orange-500',
    desc: 'Study world and Indian history from ancient civilisations to modern times.',
  },
  geography: {
    name: 'Geography',
    icon: '🗺',
    color: 'from-cyan-500 to-blue-600',
    desc: 'Explore physical and human geography with maps, concepts, and case studies.',
  },
  'physical-education': {
    name: 'Physical Education',
    icon: '🏃',
    color: 'from-red-500 to-rose-600',
    desc: 'Sports science, health, fitness, and physical wellness education.',
  },
  japanese: {
    name: 'Japanese',
    icon: '日',
    color: 'from-pink-500 to-fuchsia-600',
    desc: 'Learn Japanese language for CBSE Classes 9–12 — Hiragana, Katakana, basic Kanji, grammar, conversational skills, and JLPT preparation.',
    examBoards: ['CBSE Japanese (Second Language)', 'JLPT N5 / N4 (optional international certification)'],
    certificationPath: 'CBSE Class 10 & 12 Japanese · JLPT N5 (beginner) · JLPT N4 (elementary)',
    curriculum: [
      {
        level: 'Classes 9–10 — Script & Basics (CBSE)',
        topics: [
          'Hiragana script — all 46 basic + voiced characters (complete mastery)',
          'Katakana script — all 46 characters, used for foreign words',
          'CBSE textbook: Nawa to Tomodachi (なわとともだち) — Chapters 1–8',
          'Basic vocabulary — greetings, numbers, days, months, classroom objects',
          'Simple sentence structures: は (wa), が (ga), を (wo) particles',
          'Verbs — present tense, polite form (masu/desu forms)',
          'Introduction to Kanji — 30 essential Kanji (人、日、月、水、火、etc.)',
          'Listening practice — conversational Japanese audio exercises',
          'CBSE Class 10 exam pattern — reading, writing, grammar',
        ],
      },
      {
        level: 'Classes 11–12 — Intermediate (CBSE)',
        topics: [
          'CBSE textbook: Nawa to Tomodachi — Chapters 9–16 (Class 11–12 portion)',
          'Kanji expansion — 80+ Kanji characters with readings and stroke order',
          'Grammar — te-form verbs, potential form, conditional sentences (ba/tara)',
          'Adjective types — i-adjectives and na-adjectives, negative and past forms',
          'Describing daily life, hobbies, travel, and campus situations',
          'Reading comprehension — passages in Hiragana/Katakana/basic Kanji',
          'Written composition — short paragraphs about self and surroundings',
          'CBSE Class 12 board exam preparation — previous year papers',
        ],
      },
      {
        level: 'JLPT N5 / N4 Pathway (Optional)',
        topics: [
          'JLPT N5 — 800 vocabulary words, 100 Kanji, basic grammar (~150 hours study)',
          'JLPT N4 — 1,500 vocabulary words, 300 Kanji, intermediate grammar',
          'Reading practice — JLPT-style comprehension passages',
          'Listening practice — JLPT audio question formats',
          'Mock JLPT tests under timed conditions',
        ],
      },
    ],
    officialLinks: [
      { label: 'CBSE Japanese Syllabus', url: 'https://www.cbse.gov.in/' },
      { label: 'JLPT Official Website (Japan)', url: 'https://www.jlpt.jp/e/' },
      { label: 'Japan Foundation — Learning Resources', url: 'https://www.jpf.go.jp/e/' },
    ],
  },
  german: {
    name: 'German',
    icon: 'De',
    color: 'from-stone-500 to-zinc-700',
    desc: 'German language for CBSE Classes 9–12. A1–B1 level preparation, Deutsch für Freunde syllabus, grammar, composition, and optional DSD certification pathway.',
    examBoards: ['CBSE German (Second Language)', 'DSD I / DSD II (German Language Diploma — optional)', 'Goethe-Zertifikat A1–B1 (optional)'],
    certificationPath: 'CBSE Class 10 & 12 German · DSD I (B1 level) · Goethe A1 / A2 / B1 Certificate',
    curriculum: [
      {
        level: 'Classes 9–10 — A1 Level (CBSE)',
        topics: [
          'CBSE textbook: Deutsch für Freunde (DF) — Chapters 1–8',
          'German alphabet, pronunciation, and phonetics',
          'Introductions: Ich heiße... — greetings, farewells, numbers, days',
          'Articles (der/die/das) — nominative and accusative cases',
          'Verbs: sein (to be), haben (to have), modal verbs (können, mögen, müssen)',
          'Word order in German sentences — subject-verb-object structure',
          'Topics: family, home, school, food, hobbies, daily routine',
          'Basic reading comprehension in German',
          'Short written paragraphs (50–80 words)',
          'CBSE Class 10 exam pattern — previous year papers',
        ],
      },
      {
        level: 'Classes 11–12 — A2 to B1 Level (CBSE)',
        topics: [
          'CBSE textbook: Deutsch für Freunde — Chapters 9–16',
          'Dative and genitive cases — articles and pronouns in all four cases',
          'Past tenses: Perfekt (conversational past) and Präteritum (narrative past)',
          'Subordinate clauses with weil (because), dass (that), wenn (when/if)',
          'Adjective endings (attributive and predicative)',
          'Comparative and superlative forms',
          'Topics: travel, environment, media, careers, Germany & world',
          'Reading longer texts — newspaper-style passages',
          'Written essay (150–200 words) in German',
          'CBSE Class 12 board exam preparation',
        ],
      },
      {
        level: 'DSD / Goethe Pathway (Optional)',
        topics: [
          'DSD I — B1 level certification recognised for university admission in Germany',
          'Goethe A1 — absolute beginners, conversational focus',
          'Goethe A2 / B1 — structured for CBSE students seeking international certification',
          'Speaking practice — oral exam preparation',
          'Mock Goethe / DSD tests under exam conditions',
        ],
      },
    ],
    officialLinks: [
      { label: 'CBSE German Syllabus', url: 'https://www.cbse.gov.in/' },
      { label: 'Goethe-Institut Chennai', url: 'https://www.goethe.de/ins/in/en/sta/che.html' },
      { label: 'DSD — Deutsches Sprachdiplom', url: 'https://www.kmk.org/themen/deutsches-sprachdiplom-dsd.html' },
    ],
  },
  french: {
    name: 'French',
    icon: 'Fr',
    color: 'from-blue-500 to-rose-500',
    desc: 'French language for CBSE Classes 9–12. En Route textbook syllabus, grammar, oral and written proficiency, and DELF A1–B1 certification pathway.',
    examBoards: ['CBSE French (Second Language)', 'DELF A1 / A2 / B1 (CIEP international certification)', 'Alliance Française Examinations'],
    certificationPath: 'CBSE Class 10 & 12 French · DELF A1 (beginner) · DELF A2 · DELF B1',
    curriculum: [
      {
        level: 'Classes 9–10 — A1 Level (CBSE)',
        topics: [
          'CBSE textbook: En Route — Chapters 1–8 (Leçon 1 through Leçon 8)',
          'French alphabet, pronunciation, nasal vowels, liaison rules',
          'Greetings and introductions: Bonjour, Je m\'appelle...',
          'Articles: défini (le/la/les), indéfini (un/une/des)',
          'Verbs: être (to be), avoir (to have), -er regular verbs (parler, aimer)',
          'Gender of nouns — masculine and feminine',
          'Numbers, days, months, time telling in French',
          'Topics: family, school, food, hobbies, daily routine, Paris',
          'Basic reading comprehension in French',
          'Short written exercises — paragraph about self (60–80 words)',
          'CBSE Class 10 exam pattern — previous year papers',
        ],
      },
      {
        level: 'Classes 11–12 — A2 to B1 Level (CBSE)',
        topics: [
          'CBSE textbook: En Route — Chapters 9–16',
          'Past tenses: Passé Composé (with être/avoir) and Imparfait',
          'Future tense (futur simple) and conditional tense',
          'Negation, interrogative forms, and question words',
          'Pronominal verbs (reflexive verbs: se lever, se coucher)',
          'Direct and indirect object pronouns (le, la, lui, leur)',
          'Subjunctive mood — basic usage (il faut que...)',
          'Topics: travel, environment, careers, media, French culture',
          'Reading comprehension — authentic French texts',
          'Written essay (150–200 words) in French',
          'CBSE Class 12 board exam preparation — previous year papers',
        ],
      },
      {
        level: 'DELF Certification Pathway (Optional)',
        topics: [
          'DELF A1 — basic communication, understanding simple texts',
          'DELF A2 — routine situations, familiar environments',
          'DELF B1 — independent user, travel, work, study topics',
          'DELF 4 skills: Reading, Listening, Speaking, Writing (each section graded separately)',
          'Mock DELF tests under timed exam conditions',
          'Speaking practice — structured oral production exercises',
        ],
      },
    ],
    officialLinks: [
      { label: 'CBSE French Syllabus', url: 'https://www.cbse.gov.in/' },
      { label: 'Alliance Française Chennai', url: 'https://www.alliancefrancaise.in/chennai/' },
      { label: 'DELF / DALF Official (CIEP)', url: 'https://www.ciep.fr/delf-dalf' },
    ],
  },
};

function getCourseHref(subjectSlug: string): string {
  const query = new URLSearchParams({ subject: subjectSlug });
  return `/courses?${query.toString()}`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { subjectSlug } = await params;
  const subject = SUBJECTS[subjectSlug];

  if (!subject) {
    return { title: 'Subject Not Found' };
  }

  return {
    title: `${subject.name} Tuition — Classes 6–12 | Global Minds Academy`,
    description: `${subject.desc} Explore related courses at Global Minds Academy, Perumbakkam Chennai.`,
  };
}

export default async function SubjectDetailPage({ params }: PageProps) {
  const { subjectSlug } = await params;
  const subject = SUBJECTS[subjectSlug];

  if (!subject) {
    return (
      <>
        <Navbar />
        <main className="pt-32 min-h-screen">
          <div className="container-wide">
            <EmptyState
              icon={BookOpen}
              title="Subject Not Found"
              description="The subject you are looking for is not available yet."
              actionLabel="Browse All Subjects"
              actionHref="/subjects"
            />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const courseHref = getCourseHref(subjectSlug);
  const hasCurriculum = subject.curriculum && subject.curriculum.length > 0;

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-slate-50 via-blue-50/25 to-white pt-32 pb-20 relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_60%)] pointer-events-none" />
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <Link href="/subjects" className="inline-flex items-center gap-1 text-slate-500 text-sm mb-6 hover:text-slate-900 font-medium transition-colors">
                ← All Subjects
              </Link>
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center mb-4 text-white text-2xl font-black shadow-lg`}>
                {subject.icon}
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-black text-slate-900 mb-2 tracking-tight">
                {subject.name} <span className="text-blue-600">at GMA</span>
              </h1>
              <p className="text-lg text-slate-600 mb-6 max-w-2xl leading-relaxed">{subject.desc}</p>

              {subject.examBoards && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {subject.examBoards.map((b) => (
                    <span key={b} className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-medium shadow-xs">
                      {b}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-4">
                <Link
                  href={courseHref}
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-colors"
                >
                  Browse {subject.name} Courses <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-slate-300 bg-white text-slate-700 px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-slate-50 shadow-xs transition-colors"
                >
                  Free Counselling
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Certification Path */}
        {subject.certificationPath && (
          <section className="bg-brand-50 border-b border-brand-200">
            <div className="container-wide py-4">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-sm font-semibold text-brand-800">Certification Pathway: </span>
                  <span className="text-sm text-brand-700">{subject.certificationPath}</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Curriculum */}
        {hasCurriculum && (
          <section className="section-padding bg-white">
            <div className="container-wide">
              <h2 className="section-title mb-3">What You Will Learn</h2>
              <p className="section-subtitle mb-10">
                Our {subject.name} curriculum is structured by class level and exam board requirements.
                Every topic below is covered in GMA&apos;s {subject.name} batches.
              </p>
              <div className="space-y-6">
                {subject.curriculum!.map((level) => (
                  <div key={level.level} className="card overflow-hidden">
                    <div className={`bg-gradient-to-r ${subject.color} px-6 py-4`}>
                      <h3 className="font-display font-bold text-white">{level.level}</h3>
                    </div>
                    <div className="p-6">
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                        {level.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Official Links for language subjects */}
        {subject.officialLinks && subject.officialLinks.length > 0 && (
          <section className="section-padding bg-gray-50">
            <div className="container-wide max-w-2xl">
              <h2 className="section-title mb-6">Official Resources</h2>
              <div className="space-y-3">
                {subject.officialLinks.map((link) => (
                  <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 card hover:border-brand-300 transition-colors group">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-brand-700">{link.label}</span>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-brand-500" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA / Courses */}
        <section className="section-padding bg-white">
          <div className="container-wide max-w-3xl">
            <div className="card p-6 sm:p-8 text-center">
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-3">
                Start Learning {subject.name}
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                Browse available courses for {subject.name} or contact us to book a free demo class at our Perumbakkam centre.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link href={courseHref} className="btn-primary inline-flex items-center gap-2">
                  View {subject.name} Courses <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Free Demo Class
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
