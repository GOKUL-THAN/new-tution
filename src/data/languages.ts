export interface LanguageLevelTrack {
  code: string;
  academyStage: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  duration: string;
  targetAudience: string;
  objectives: string[];
  modules: {
    title: string;
    grammar: string;
    vocabularyTarget: string;
    readingExercise: string;
    writingExercise: string;
    listeningSpeaking: string;
  }[];
  assessment: string;
}

export interface LanguageProfile {
  slug: 'english' | 'tamil' | 'japanese' | 'german' | 'french';
  name: string;
  nativeLabel: string;
  speechLang: string;
  tagline: string;
  intro: string;
  eligibility: string;
  ageGroups: string;
  formats: string;
  scheduleSummary: string;
  feeNote: string;
  officialExamBody?: {
    examName: string;
    organiser: string;
    officialUrl: string;
    lastVerified: string;
    levelsCovered: string[];
    accreditationNotice: string;
  };
  tracks: LanguageLevelTrack[];
  vocabulary: { word: string; pronunciation: string; meaning: string; example: string }[];
  conversation: { speaker: string; line: string; translation: string }[];
  quiz: { prompt: string; options: string[]; correctIndex: number; explanation: string }[];
}

const allLanguageProfiles: LanguageProfile[] = [
  {
    slug: 'english',
    name: 'English',
    nativeLabel: 'English (Academic, Spoken & Communication)',
    speechLang: 'en-IN',
    tagline: 'School curriculum mastery, grammar, spoken fluency, public speaking, and academic writing.',
    intro:
      'Structured English training spanning foundational grammar and comprehension through CBSE/ICSE/State Board writing formats, public speaking, presentations, and interview communication.',
    eligibility: 'Open to school learners (Classes 6–12), college students, and entrance/language test candidates.',
    ageGroups: 'Ages 11–18 (School) · 18+ (Academic & Interview Track)',
    formats: 'Offline (Perumbakkam Centre) & Live Online Interactive Batches',
    scheduleSummary: 'Weekday evening & weekend batches · 3 hours/week',
    feeNote: 'From ₹2,000/month (confirm exact track & batch fee during counselling)',
    officialExamBody: {
      examName: 'School Boards (CBSE/CISCE/TN) · IELTS / TOEFL Preparation Support',
      organiser: 'Respective School Boards / IDP / ETS',
      officialUrl: 'https://cbseacademic.nic.in/',
      lastVerified: '2026-12-02',
      levelsCovered: ['Basic', 'Intermediate', 'Advanced', 'Academic & Presentation'],
      accreditationNotice:
        'Global Minds Academy provides academic tuition and spoken/exam preparation. Official school board certificates and IELTS/TOEFL score reports are issued solely by the respective examining bodies.',
    },
    tracks: [
      {
        code: 'Basic',
        academyStage: 'Beginner',
        title: 'Foundations: Grammar, Reading & Everyday Fluency',
        duration: '12 Weeks',
        targetAudience: 'Middle schoolers and learners strengthening core sentence accuracy.',
        objectives: [
          'Master parts of speech, core tenses, articles, and prepositions',
          'Build active daily vocabulary and clear pronunciation',
          'Write coherent paragraphs and short narrative compositions',
        ],
        modules: [
          {
            title: 'Module 1: Sentence Architecture & Tenses',
            grammar: 'Simple, continuous, and perfect tenses; subject-verb agreement',
            vocabularyTarget: '150 high-frequency academic & everyday words',
            readingExercise: 'Short factual & narrative unseen passages with literal comprehension',
            writingExercise: 'Guided paragraph writing & error-correction drills',
            listeningSpeaking: 'Pronunciation drill, slow dictation & guided classroom Q&A',
          },
          {
            title: 'Module 2:Everyday Communication & Comprehension',
            grammar: 'Modals, prepositions, adjectives & adverbs in context',
            vocabularyTarget: 'Synonyms, antonyms, idioms & contextual usage',
            readingExercise: 'Vocabulary-in-context inference passages',
            writingExercise: 'Informal letters, diary entries & notice writing',
            listeningSpeaking: '2-minute structured self-introduction & role-play',
          },
        ],
        assessment: 'Weekly grammar worksheets + end-of-term reading/writing evaluation.',
      },
      {
        code: 'Intermediate',
        academyStage: 'Intermediate',
        title: 'Academic English, Board Writing & Critical Reading',
        duration: '16 Weeks',
        targetAudience: 'Classes 9–12 (CBSE, ICSE, ISC, TN Board) and CUET English candidates.',
        objectives: [
          'Master active/passive voice, reported speech, and complex clause synthesis',
          'Excel in unseen comprehension inference and board long-answer formats',
          'Write formal letters, analytical paragraphs, reports, and speeches',
        ],
        modules: [
          {
            title: 'Module 1: Transformation & Analytical Writing',
            grammar: 'Voice, narration, conditionals, relative & adverbial clauses',
            vocabularyTarget: 'Board-level register, formal connectors & phrasal verbs',
            readingExercise: 'Discursive & case-based unseen passages (CBSE/ICSE pattern)',
            writingExercise: 'Formal editor letters, analytical data paragraphs & reports',
            listeningSpeaking: 'Panel discussion, news summarisation & listening notes',
          },
        ],
        assessment: 'Timed 80-mark board-style paper + oral presentation assessment.',
      },
      {
        code: 'Advanced',
        academyStage: 'Advanced',
        title: 'Public Speaking, Presentation & Interview Communication',
        duration: '12 Weeks',
        targetAudience: 'Senior students, debate teams, and college/career readiness learners.',
        objectives: [
          'Deliver persuasive speeches and structured slide presentations',
          'Handle extempore speaking, debates, and academic/admission interviews',
          'Edit essays for precision, tone, and rhetorical strength',
        ],
        modules: [
          {
            title: 'Module 1: Rhetoric, Presentations & Interviews',
            grammar: 'Nuanced modality, parallel structure, emphasis & cohesion',
            vocabularyTarget: 'Persuasive, analytical & professional domain lexis',
            readingExercise: 'Editorial critique & argument-mapping exercises',
            writingExercise: 'Statement of purpose, argumentative essays & executive summaries',
            listeningSpeaking: 'Mock interviews, 5-minute timed presentations & rebuttal drills',
          },
        ],
        assessment: 'Recorded final presentation + mock interview rubric evaluation.',
      },
    ],
    vocabulary: [
      { word: 'Articulate', pronunciation: 'ahr-TIK-yuh-lit', meaning: 'Able to express ideas clearly and fluently', example: 'She delivered an articulate presentation.' },
      { word: 'Inference', pronunciation: 'IN-fer-uhns', meaning: 'Conclusion reached using evidence and reasoning', example: 'Board passages test critical inference.' },
      { word: 'Coherent', pronunciation: 'koh-HEER-uhnt', meaning: 'Logically unified and easy to follow', example: 'Keep essay paragraphs coherent.' },
    ],
    conversation: [
      { speaker: 'Student', line: 'How should I open a formal letter to the editor?', translation: 'Academic writing query' },
      { speaker: 'Mentor', line: 'Begin with a concise subject line, cite the public issue in sentence one, and present two supporting points.', translation: 'Structured response' },
    ],
    quiz: [
      {
        prompt: 'Which sentence demonstrates correct subject-verb agreement?',
        options: [
          'Neither the students nor the teacher were late.',
          'Neither the students nor the teacher was late.',
          'Each of the books are on the shelf.',
          'The committee are divided in its decision.',
        ],
        correctIndex: 1,
        explanation: 'With "neither ... nor", the verb agrees with the nearer noun ("the teacher", singular -> "was").',
      },
    ],
  },
  {
    slug: 'tamil',
    name: 'Tamil',
    nativeLabel: 'தமிழ் (Samacheer Kalvi, CBSE & Spoken)',
    speechLang: 'ta-IN',
    tagline: 'Reading, writing, Nannool grammar, Thirukkural, literature, and SSLC/HSC board mastery.',
    intro:
      'Comprehensive Tamil language coaching covering foundational alphabet fluency, spoken confidence, grammar (இலக்கணம்), composition, Sangam/Thirukkural literature, and Tamil Nadu State Board & CBSE exam preparation.',
    eligibility: 'School learners (CBSE & Samacheer Kalvi Classes 6–12) and heritage/beginner learners.',
    ageGroups: 'Ages 10–18 · Adult Spoken Tamil batches on request',
    formats: 'Offline (Perumbakkam Centre) & Online Interactive Batches',
    scheduleSummary: 'Weekday & weekend batches · 3 hours/week',
    feeNote: 'From ₹2,000/month (confirm exact batch fee during counselling)',
    officialExamBody: {
      examName: 'Tamil Nadu SSLC / HSC & CBSE Tamil',
      organiser: 'TN DGE (Samacheer Kalvi) / CBSE',
      officialUrl: 'https://dge.tn.gov.in/',
      lastVerified: '2026-12-02',
      levelsCovered: ['Basic Tamil', 'Grammar & Composition', 'SSLC / HSC / CBSE Exam Track'],
      accreditationNotice:
        'Academy tuition supports school curricula and fluency. Official board examinations are conducted by TN DGE and CBSE.',
    },
    tracks: [
      {
        code: 'Basic',
        academyStage: 'Beginner',
        title: 'Foundations: Script (247 Letters), Reading & Spoken Fluency',
        duration: '12 Weeks',
        targetAudience: 'Beginners and students strengthening Tamil reading & spelling.',
        objectives: [
          'Read and write உயிர், மெய், உயிர்மெய், ஆய்த எழுத்து (247 letters) cleanly',
          'Build everyday spoken Tamil vocabulary and polite sentence construction',
          'Read and explain selected Thirukkural couplets',
        ],
        modules: [
          {
            title: 'Module 1: எழுத்துப் பயிற்சி & வாசிப்பு',
            grammar: 'பெயர்ச்சொல், வினைச்சொல், திணை, பால், எண், இடம்',
            vocabularyTarget: '200 core Tamil words & Thirukkural key terms',
            readingExercise: 'Short prose stories and Thirukkural couplet reading',
            writingExercise: 'Dictation (கட்டளை எழுத்து) & short 5-sentence paragraphs',
            listeningSpeaking: 'Everyday conversational Tamil & clear உச்சரிப்பு (pronunciation)',
          },
        ],
        assessment: 'Dictation test, couplet recitation & basic comprehension quiz.',
      },
      {
        code: 'Intermediate',
        academyStage: 'Intermediate',
        title: 'Grammar (இலக்கணம்), Comprehension & Composition',
        duration: '16 Weeks',
        targetAudience: 'Middle & secondary school students (Classes 6–10 CBSE & Samacheer).',
        objectives: [
          'Master வேற்றுமை உருபுகள், புணர்ச்சி விதிகள், and பகுபத உறுப்பிலக்கணம்',
          'Write formal letters (அலுவலகக் கடிதம்), essays (கட்டுரை), and precis',
          'Prepare thoroughly for Class 10 SSLC / CBSE Tamil examinations',
        ],
        modules: [
          {
            title: 'Module 1: சொல்லிலக்கணம் & கட்டுரைத் திறன்',
            grammar: 'வேற்றுமை, தொகைநிலைத் தொடர், புணர்ச்சி',
            vocabularyTarget: 'பழமொழிகள், மரபுத்தொடர்கள் & academic synonyms',
            readingExercise: 'Unseen Tamil comprehension & poetry annotation',
            writingExercise: '600-word structured essays & official letters',
            listeningSpeaking: 'Tamil speech delivery & literary discussion',
          },
        ],
        assessment: 'Chapter grammar tests + Class 10 pattern model paper.',
      },
      {
        code: 'Advanced',
        academyStage: 'Advanced',
        title: 'Literature (இலக்கியம்), Prosody & HSC Mastery',
        duration: '16 Weeks',
        targetAudience: 'Classes 11–12 Higher Secondary Tamil & advanced learners.',
        objectives: [
          'Analyse Sangam poetry (புறநானூறு, அகநானூறு), Kambaramayanam & Bharathiyar works',
          'Apply யாப்பிலக்கணம் and அணியிலக்கணம் accurately in board answers',
          'Deliver structured answer presentation for top HSC scores',
        ],
        modules: [
          {
            title: 'Module 1: இலக்கிய நயம் & செய்யுள் விளக்கம்',
            grammar: 'யாப்பு, அணி, திணை-துறை விளக்கம்',
            vocabularyTarget: 'Classical Tamil root vocabulary & poetic devices',
            readingExercise: 'Classical poem interpretation with context',
            writingExercise: 'Board-rubric long answers (நெடுவினா) & appreciation essays',
            listeningSpeaking: 'Elocution practice on classical & modern themes',
          },
        ],
        assessment: 'Full HSC pattern 90-mark mock paper evaluation.',
      },
    ],
    vocabulary: [
      { word: 'அறிவியல் (Ariviyal)', pronunciation: 'A-ri-vi-yal', meaning: 'Science / Systematic knowledge', example: 'அறிவியல் சிந்தனை வளர்க்க வேண்டும்.' },
      { word: 'ஒழுக்கம் (Olukkam)', pronunciation: 'O-zhuk-kam', meaning: 'Discipline / Ethical conduct', example: 'ஒழுக்கம் விழுப்பம் தரலான்.' },
      { word: 'இலக்கியம் (Ilakkiyam)', pronunciation: 'I-lak-ki-yam', meaning: 'Literature', example: 'தமிழ் இலக்கியம் செழுமையானது.' },
    ],
    conversation: [
      { speaker: 'மாணவர்', line: 'வணக்கம் ஐயா, இன்று நாம் எந்த இலக்கணப் பகுதியைப் படிப்போம்?', translation: 'Hello sir, which grammar topic will we study today?' },
      { speaker: 'ஆசிரியர்', line: 'வணக்கம்! இன்று வேற்றுமை உருபுகளையும் திருக்குறள் பொருளையும் கற்போம்.', translation: 'Hello! Today we learn case suffixes and Thirukkural meanings.' },
    ],
    quiz: [
      {
        prompt: 'தமிழில் மொத்த எழுத்துகள் எத்தனை? (Total letters in standard Tamil script)',
        options: ['216', '247', '240', '252'],
        correctIndex: 1,
        explanation: '12 உயிர் + 18 மெய் + 216 உயிர்மெய் + 1 ஆய்த எழுத்து = 247 எழுத்துகள்.',
      },
    ],
  },
  {
    slug: 'japanese',
    name: 'Japanese',
    nativeLabel: '日本語 (Academy Track & JLPT N5–N1 Guide)',
    speechLang: 'ja-JP',
    tagline: 'Hiragana, Katakana, Kanji, conversation, Japanese culture & structured JLPT preparation.',
    intro:
      'Step-by-step Japanese coaching starting from Hiragana and Katakana scripts up to Kanji, grammar patterns, listening comprehension, and CBSE / JLPT examination readiness.',
    eligibility: 'School students (CBSE Japanese Classes 6–12), college students, and working learners.',
    ageGroups: 'Ages 12+ (Youth & Adult cohorts)',
    formats: 'Online Live Batches & Hybrid Perumbakkam Sessions',
    scheduleSummary: 'Weekend & weekday evening batches · 3–4 hours/week',
    feeNote: 'Confirm per-level batch fee during counselling (N5/N4 foundation batches active)',
    officialExamBody: {
      examName: 'JLPT (Japanese-Language Proficiency Test: N5, N4, N3, N2, N1)',
      organiser: 'The Japan Foundation & Japan Educational Exchanges and Services (JEES)',
      officialUrl: 'https://www.jlpt.jp/',
      lastVerified: '2026-12-02',
      levelsCovered: ['N5 (Active)', 'N4 (Active)', 'N3 (On Request)', 'N2 / N1 (Guidance)'],
      accreditationNotice:
        'Academy teaching levels (Beginner/Intermediate/Advanced) are instructional stages only. Official JLPT examinations and certificates are administered exclusively by The Japan Foundation / JEES at designated centres.',
    },
    tracks: [
      {
        code: 'N5',
        academyStage: 'Beginner',
        title: 'Japanese Foundation & JLPT N5 Readiness',
        duration: '16–20 Weeks',
        targetAudience: 'Absolute beginners learning scripts, basic grammar & daily conversation.',
        objectives: [
          'Master all 46 Hiragana and 46 Katakana characters + ~100 foundational Kanji',
          'Use core particles (は, が, を, に, で, へ) and polite です / ます verb forms',
          'Understand ~800 N5 vocabulary words and slow everyday conversations',
        ],
        modules: [
          {
            title: 'Module 1: Hiragana, Katakana & Self-Introduction',
            grammar: 'N1 は N2 です, demonstratives (これ/それ/あれ), numbers & time',
            vocabularyTarget: '250 daily words, greetings & classroom phrases',
            readingExercise: 'Hiragana/Katakana menus, signs & short intro cards',
            writingExercise: 'Stroke-order kana worksheets & 5-sentence diary entry',
            listeningSpeaking: 'Listening to slow greetings & timed self-introduction (自己紹介)',
          },
          {
            title: 'Module 2: Verbs, Adjectives & N5 Kanji (~100)',
            grammar: 'Verb ます / ません / ました, て-form requests, い & な adjectives',
            vocabularyTarget: '550 additional N5 words + 100 core Kanji',
            readingExercise: 'Short schedules, notices & N5 passage drills',
            writingExercise: 'Kanji recognition & guided daily routine paragraph',
            listeningSpeaking: 'Shopping, travel directions & JLPT N5 mock audio tracks',
          },
        ],
        assessment: 'Kana fluency check + full simulated N5 Vocabulary/Grammar/Reading/Listening mock.',
      },
      {
        code: 'N4',
        academyStage: 'Intermediate',
        title: 'Elementary-Plus & JLPT N4 Readiness',
        duration: '20 Weeks',
        targetAudience: 'Learners who completed N5 / Beginner Japanese.',
        objectives: [
          'Reach ~300 Kanji and ~1,500 vocabulary words',
          'Use plain/casual speech, potential, volitional, passive & conditional forms (ば/たら)',
          'Read multi-paragraph emails and everyday narratives comfortably',
        ],
        modules: [
          {
            title: 'Module 1: Plain Form, Conditionals & Honorific Basics',
            grammar: 'Dictionary/ない/た forms, ～と思います, ～てみます, られる/させる',
            vocabularyTarget: '700 N4 words + 200 new Kanji',
            readingExercise: 'Emails, cultural articles & comparative passages',
            writingExercise: 'Opinion paragraphs & formal vs casual dialogue rewrites',
            listeningSpeaking: 'Natural-speed situational role-play & polite honorific etiquette',
          },
        ],
        assessment: 'Simulated JLPT N4 mock test & 5-minute conversation assessment.',
      },
      {
        code: 'N3–N1',
        academyStage: 'Advanced',
        title: 'Intermediate / Upper-Intermediate Pathway (N3 active on confirmation; N2/N1 syllabus guidance)',
        duration: '24 Weeks (N3)',
        targetAudience: 'Students progressing past N4 towards JLPT N3 or CBSE Senior Japanese.',
        objectives: [
          'Bridge everyday conversation to newspaper/workplace reading (N3 ~650 Kanji)',
          'Clarify official JLPT N2 (~1,000 Kanji) & N1 (~2,000 Kanji) self-study & exam requirements',
        ],
        modules: [
          {
            title: 'Module 1: N3 Grammar Nuance & Rapid Reading',
            grammar: '～ようにする, ～わけだ, ～によって, passive-causative',
            vocabularyTarget: 'N3 core vocabulary & compound Kanji',
            readingExercise: 'Short essays & workplace notices',
            writingExercise: 'Structured reflection essays',
            listeningSpeaking: 'Comprehending normal-speed spoken summaries & interviews',
          },
        ],
        assessment: 'N3-level comprehension & listening mock evaluation.',
      },
    ],
    vocabulary: [
      { word: 'おはようございます', pronunciation: 'Ohayou gozaimasu', meaning: 'Good morning (polite)', example: '先生、おはようございます。' },
      { word: '勉強 (べんきょう)', pronunciation: 'Benkyou', meaning: 'Study', example: '毎日日本語を勉強します。' },
      { word: 'わかります', pronunciation: 'Wakarimasu', meaning: 'To understand', example: 'はい、よくわかります。' },
    ],
    conversation: [
      { speaker: 'A', line: 'はじめまして。チェンナイからきました。', translation: 'Nice to meet you. I came from Chennai.' },
      { speaker: 'B', line: 'よろしくおねがいします。日本語のべんきょうはどうですか。', translation: 'Pleased to meet you! How is your Japanese study going?' },
    ],
    quiz: [
      {
        prompt: 'Which particle marks the direct object of an action verb in Japanese?',
        options: ['は (wa)', 'を (wo / o)', 'で (de)', 'から (kara)'],
        correctIndex: 1,
        explanation: 'を (pronounced "o") marks the direct object — e.g., 本を読みます (read a book).',
      },
    ],
  },
  {
    slug: 'german',
    name: 'German',
    nativeLabel: 'Deutsch (CEFR A1–C2 & Goethe Prep Pathway)',
    speechLang: 'de-DE',
    tagline: 'Pronunciation, cases & articles, conversation, academic German & Goethe exam preparation.',
    intro:
      'Structured German courses aligned with CEFR levels (A1–B1 taught in regular/request cohorts; B2–C2 roadmap & examination guidance), building clear pronunciation, grammar accuracy, and Goethe-Zertifikat readiness.',
    eligibility: 'School students (CBSE/ICSE German), STEM university aspirants & adult learners.',
    ageGroups: 'Ages 12+ · School & University Study-Abroad Aspirants',
    formats: 'Live Online Batches & Hybrid Perumbakkam Centre',
    scheduleSummary: 'Weekday evening & weekend batches · 3–4 hours/week',
    feeNote: 'Confirm level-wise batch fees during counselling',
    officialExamBody: {
      examName: 'Goethe-Zertifikat (A1, A2, B1, B2, C1, C2)',
      organiser: 'Goethe-Institut',
      officialUrl: 'https://www.goethe.de/',
      lastVerified: '2026-12-02',
      levelsCovered: ['A1 (Active)', 'A2 (Active)', 'B1 (Active on cohort)', 'B2–C2 (Advanced Roadmap / Confirmation)'],
      accreditationNotice:
        'Global Minds Academy provides CEFR-aligned tuition and mock preparation. Official Goethe-Zertifikat exams and diplomas are conducted solely by Goethe-Institut authorised centres.',
    },
    tracks: [
      {
        code: 'A1–A2',
        academyStage: 'Beginner',
        title: 'CEFR A1 & A2 — Alphabet, Cases & Everyday German',
        duration: '14–16 Weeks per sub-level',
        targetAudience: 'Beginners & CBSE Classes 6–10 German learners.',
        objectives: [
          'Master German alphabet, umlauts (ä, ö, ü, ß), and V2 verb-second word order',
          'Use Nominative, Accusative, and Dative articles & pronouns accurately',
          'Handle everyday dialogues, emails, and short reading tasks (Goethe A1/A2 format)',
        ],
        modules: [
          {
            title: 'Module 1: Pronunciation, Articles & Present Tense (A1)',
            grammar: 'der/die/das, ein/eine, Nominativ & Akkusativ, modal verbs',
            vocabularyTarget: '650 A1 words (greetings, family, food, city, time)',
            readingExercise: 'Forms, timetables & short advertisements',
            writingExercise: 'Postcards, form filling & 40-word emails',
            listeningSpeaking: 'Spelling aloud, ordering & structured A1 Sprechen cards',
          },
          {
            title: 'Module 2: Past Tense (Perfekt), Dativ & Connectors (A2)',
            grammar: 'Perfekt with haben/sein, Dativ prepositions, weil/dass/wenn',
            vocabularyTarget: '1,300 cumulative words for everyday situations',
            readingExercise: 'Short blog articles, letters & announcements',
            writingExercise: '70-word personal & semi-formal emails',
            listeningSpeaking: 'Planning events together & past-weekend storytelling',
          },
        ],
        assessment: 'Four-skill Goethe-pattern evaluation (Lesen, Hören, Schreiben, Sprechen).',
      },
      {
        code: 'B1',
        academyStage: 'Intermediate',
        title: 'CEFR B1 — Independent Communication & Goethe B1 Prep',
        duration: '18 Weeks',
        targetAudience: 'Students seeking university/internship qualification & CBSE Class 11–12.',
        objectives: [
          'Express opinions, comparisons, and nuanced arguments in writing and speech',
          'Master Präteritum, Konjunktiv II (polite requests/hypotheticals), and relative clauses',
          'Complete full timed B1 Lesen, Hören, Schreiben & Sprechen practice papers',
        ],
        modules: [
          {
            title: 'Module 1: Complex Clauses & Presentation (B1)',
            grammar: 'Genitiv, Passiv, Konjunktiv II, obwohl/trotzdem, zu+Infinitiv',
            vocabularyTarget: '2,400 cumulative CEFR B1 vocabulary',
            readingExercise: 'Newspaper features & workplace guidelines',
            writingExercise: 'Opinion forum posts & formal complaint/request emails',
            listeningSpeaking: '3-minute structured topic presentation + Q&A',
          },
        ],
        assessment: 'Simulated 4-module Goethe B1 mock exam.',
      },
      {
        code: 'B2–C2',
        academyStage: 'Advanced',
        title: 'CEFR B2 / C1 / C2 — Academic & Advanced Pathway (On Confirmation)',
        duration: '20+ Weeks (Cohort-dependent)',
        targetAudience: 'University study-in-Germany candidates beyond B1.',
        objectives: [
          'Develop academic reading precision, formal registers, and complex argumentation (B2–C1)',
          'Verify C1/C2 availability and bespoke 1:1 mentoring schedule at admission counselling',
        ],
        modules: [
          {
            title: 'Module 1: Academic German & Debate',
            grammar: 'Nominalisierung, Partizipialattribute, Konjunktiv I (reported speech)',
            vocabularyTarget: 'Academic & technical registers',
            readingExercise: 'University & scientific summaries',
            writingExercise: 'Structured argumentative essays (Erörterung)',
            listeningSpeaking: 'Academic seminar discussions & critical rebuttal',
          },
        ],
        assessment: 'Portfolio writing review & oral seminar assessment.',
      },
    ],
    vocabulary: [
      { word: 'Guten Morgen', pronunciation: 'GOO-ten MOR-gen', meaning: 'Good morning', example: 'Guten Morgen! Wie geht es Ihnen?' },
      { word: 'Die Wissenschaft', pronunciation: 'dee VIS-sen-shaft', meaning: 'Science / Scholarship', example: 'Wissenschaft verbindet die Welt.' },
      { word: 'Entschuldigung', pronunciation: 'ent-SHOOL-dee-gung', meaning: 'Excuse me / Sorry', example: 'Entschuldigung, können Sie das wiederholen?' },
    ],
    conversation: [
      { speaker: 'A', line: 'Hallo! Lernst du Deutsch für das Studium?', translation: 'Hi! Are you learning German for university study?' },
      { speaker: 'B', line: 'Ja, ich bereite mich auf das Goethe-Zertifikat vor.', translation: 'Yes, I am preparing for the Goethe-Zertifikat.' },
    ],
    quiz: [
      {
        prompt: 'What is the German definite article for plural nouns in the Nominative case?',
        options: ['der', 'das', 'die', 'den'],
        correctIndex: 2,
        explanation: '"die" is the definite article for both feminine singular and all plural nouns in the Nominative case.',
      },
    ],
  },
  {
    slug: 'french',
    name: 'French',
    nativeLabel: 'Français (CEFR A1–C2 & DELF Prep Pathway)',
    speechLang: 'fr-FR',
    tagline: 'Phonetics, grammar, reading/writing fluency, Francophone culture & DELF exam prep.',
    intro:
      'Complete French learning pathways covering school boards (CBSE/ICSE) and CEFR levels A1–B1 (plus B2–C2 mentorship on confirmation), aligned with France Éducation international DELF standards.',
    eligibility: 'School students (CBSE/ICSE French), college learners & DELF aspirants.',
    ageGroups: 'Ages 11+ · Youth & Adult Batches',
    formats: 'Online Interactive Batches & Perumbakkam Classroom Support',
    scheduleSummary: 'Weekday & weekend slots · 3 hours/week',
    feeNote: 'Confirm per-level fees during counselling',
    officialExamBody: {
      examName: 'DELF / DALF (A1, A2, B1, B2, C1, C2)',
      organiser: 'France Éducation international (administered via Alliance Française)',
      officialUrl: 'https://www.france-education-international.fr/',
      lastVerified: '2026-12-02',
      levelsCovered: ['A1 (Active)', 'A2 (Active)', 'B1 (Active)', 'B2–C2 (Confirmation / Advanced)'],
      accreditationNotice:
        'Global Minds Academy conducts preparation classes only. Official DELF/DALF diplomas are awarded exclusively by France Éducation international through accredited examination centres.',
    },
    tracks: [
      {
        code: 'A1–A2',
        academyStage: 'Beginner',
        title: 'CEFR A1 & A2 — Alphabet, Passé Composé & DELF A1/A2 Prep',
        duration: '14–16 Weeks per sub-level',
        targetAudience: 'Beginners & CBSE/ICSE middle-to-secondary French students.',
        objectives: [
          'Master French nasal vowels, silent endings, liaisons, and accent marks (é, è, ê, ç)',
          'Use present, passé composé, imparfait, and futur proche accurately',
          'Handle everyday communication, postcards, and school/DELF A1–A2 tasks',
        ],
        modules: [
          {
            title: 'Module 1: Phonetics, Articles & Present Tense (A1)',
            grammar: 'le/la/les, un/une/des, être/avoir/-er verbs, negation (ne...pas)',
            vocabularyTarget: '600 A1 words (greetings, school, family, hobbies)',
            readingExercise: 'Short invitations, timetables & messages',
            writingExercise: 'Self-introduction cards & 50-word personal messages',
            listeningSpeaking: 'Guided dialogue, numbers, dates & pronunciation coaching',
          },
          {
            title: 'Module 2: Past Tenses & Pronouns (A2)',
            grammar: 'Passé composé vs Imparfait, COD/COI pronouns, reflexive verbs',
            vocabularyTarget: '1,200 cumulative words & travel/health phrases',
            readingExercise: 'News briefs, cultural notes & emails',
            writingExercise: '80-word diary entries & event invitations',
            listeningSpeaking: 'Role-play scenarios & DELF A2 monologue card practice',
          },
        ],
        assessment: 'Four-skill DELF A1/A2 practice test (Compréhension, Production écrite & orale).',
      },
      {
        code: 'B1',
        academyStage: 'Intermediate',
        title: 'CEFR B1 — Expression, Subjonctif Basics & DELF B1 Prep',
        duration: '18 Weeks',
        targetAudience: 'Board Class 11–12 learners & DELF B1 candidates.',
        objectives: [
          'Debate everyday social, educational, and environmental themes fluently',
          'Use subjonctif présent, conditionnel présent, and relative pronouns (qui/que/dont/où)',
          'Practise full DELF B1 reading, listening, essay, and interactive speaking',
        ],
        modules: [
          {
            title: 'Module 1: Argumentation & Subjonctif (B1)',
            grammar: 'Subjonctif après il faut que, conditionnel, discourse connectors',
            vocabularyTarget: '2,200 cumulative B1 words',
            readingExercise: 'Editorial opinions & Francophone cultural features',
            writingExercise: '160–180 word opinion letters & persuasive essays',
            listeningSpeaking: 'Interactive problem-solving role-play + 3-minute monologue',
          },
        ],
        assessment: 'Simulated DELF B1 mock paper & oral jury simulation.',
      },
      {
        code: 'B2–C2',
        academyStage: 'Advanced',
        title: 'CEFR B2 / C1 / C2 — Upper-Intermediate & Academic Track (On Confirmation)',
        duration: '20+ Weeks (Cohort-dependent)',
        targetAudience: 'Advanced learners preparing for DELF B2 or DALF C1/C2.',
        objectives: [
          'Synthesise multi-source Francophone articles and defend complex arguments',
          'Confirm bespoke mentor availability during admission counselling',
        ],
        modules: [
          {
            title: 'Module 1: Synthèse & Débat Structuré',
            grammar: 'Subjonctif passé, concordance des temps, nominalisation',
            vocabularyTarget: 'Formal, journalistic & academic Francophone registers',
            readingExercise: 'Long-form essays & press dossiers',
            writingExercise: 'Formal argumentative letters & synthesis essays',
            listeningSpeaking: 'Structured debate & audio documentary analysis',
          },
        ],
        assessment: 'DELF B2/DALF-format essay & oral debate rubric.',
      },
    ],
    vocabulary: [
      { word: 'Bonjour', pronunciation: 'bohn-ZHOOR', meaning: 'Hello / Good day', example: 'Bonjour ! Comment allez-vous ?' },
      { word: 'La bibliothèque', pronunciation: 'lah bee-blee-oh-TEK', meaning: 'Library', example: 'J’étudie à la bibliothèque.' },
      { word: 'Comprendre', pronunciation: 'kohm-PRAHN-druh', meaning: 'To understand', example: 'Il est important de bien comprendre la grammaire.' },
    ],
    conversation: [
      { speaker: 'A', line: 'Bonjour ! Vous préparez l’examen DELF cette année ?', translation: 'Hello! Are you preparing for the DELF exam this year?' },
      { speaker: 'B', line: 'Oui, je révise la grammaire et la compréhension orale.', translation: 'Yes, I am revising grammar and listening comprehension.' },
    ],
    quiz: [
      {
        prompt: 'Which auxiliary verb is used with "aller" (to go) in the passé composé?',
        options: ['avoir', 'être', 'faire', 'prendre'],
        correctIndex: 1,
        explanation: 'Verbs of motion/state change such as "aller" take "être" in compound past tenses ("je suis allé(e)").',
      },
    ],
  },
];

export const LANGUAGE_PROFILES = allLanguageProfiles.filter(
  (profile) => profile.slug !== 'english' && profile.slug !== 'tamil',
);

export function getLanguageProfile(slug: string): LanguageProfile | undefined {
  return LANGUAGE_PROFILES.find((l) => l.slug === slug);
}
