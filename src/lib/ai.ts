export interface AiStudyResponse {
  answer: string;
  provider: 'openai' | 'guided-offline';
  disclaimer: string;
}

export interface AiWebsiteResponse {
  answer: string;
  provider: 'openai' | 'guided-offline';
}

const EDUCATIONAL_DISCLAIMER =
  'AI study assistance is provided for conceptual guidance only. Always verify official exam dates, eligibility, and syllabus details from official examination authorities.';

const WEBSITE_CONTEXT = `You are the friendly and knowledgeable website assistant for Global Minds Academy, an education centre in Perumbakkam, Chennai. Answer questions using only these verified facts:

LOCATION & CONTACT:
- Address: Global Minds Academy, Perumbakkam Main Road, Near Perumbakkam Bus Terminus, Perumbakkam, Chennai 600 100, Tamil Nadu, India.
- Phone/WhatsApp: +91 95974 37333 | Email: globalminds.learn@gmail.com
- Working hours: Monday to Saturday, 8 AM to 8 PM. Sundays by appointment.
- Google Maps: search "Global Minds Academy Perumbakkam Chennai" or use /contact page.

ABOUT THE ACADEMY:
- Founded in 2016 in Perumbakkam on the OMR corridor, Chennai.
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

RULES: Never invent exact fees, scores, seat counts, or schedules not listed above. If asked about something not covered, point to /contact or +91 95974 37333. Keep responses helpful, concise, and friendly. Respond in the same language the user writes in (Tamil or English).`;

/**
 * Strips common personal identifiers before sending study queries to an external AI provider.
 */
function sanitizeStudentText(text: string): string {
  return text
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[email-redacted]')
    .replace(/\b(?:\+91[-\s]?)?[6-9]\d{9}\b/g, '[phone-redacted]')
    .trim()
    .slice(0, 1500);
}

const WEBSITE_PAGE_GUIDES: Array<{ match: RegExp; href: string; label: string }> = [
  { match: /teacher|faculty/, href: '/teachers', label: 'faculty directory' },
  { match: /career|profession/, href: '/career-paths', label: 'career guidance' },
  { match: /college|university/, href: '/college-guide', label: 'college guide' },
  { match: /privacy|personal data/, href: '/privacy', label: 'privacy policy' },
  { match: /refund|cancellation/, href: '/refund-policy', label: 'refund policy' },
  { match: /cookie/, href: '/cookie-policy', label: 'cookie policy' },
  { match: /accessibility/, href: '/accessibility', label: 'accessibility information' },
  { match: /study plan|planner|pomodoro/, href: '/study-planner', label: 'study planner' },
  { match: /result|testimonial|student success/, href: '/results', label: 'student results and stories' },
  { match: /language|japanese|german|french|tamil|english/, href: '/languages', label: 'language programmes' },
  { match: /board|cbse|ib|igcse/, href: '/boards', label: 'school boards' },
  { match: /subject/, href: '/subjects', label: 'subjects' },
  { match: /admission|enrol|enroll|batch|schedule|timing/, href: '/admissions', label: 'admissions and schedules' },
  { match: /course|jee|neet|olympiad|entrance exam/, href: '/entrance-exams', label: 'exam preparation' },
  { match: /about|academy|who are you/, href: '/about', label: 'about the academy' },
];

export async function generateWebsiteAnswer(
  prompt: string,
  websiteContext: Array<{
    id: string;
    title: string;
    subtitle: string;
    description: string;
    href: string;
  }> = [],
): Promise<AiWebsiteResponse> {
  const cleanPrompt = sanitizeStudentText(prompt);
  const apiKey = process.env.OPENAI_API_KEY;
  const searchContext = websiteContext
    .map((item) => `${sanitizeStudentText(item.title)} — ${sanitizeStudentText(item.subtitle)}: ${sanitizeStudentText(item.description)} (${item.href})`)
    .join('\n');

  if (apiKey) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.2,
          max_tokens: 500,
          messages: [
            {
              role: 'system',
              content: searchContext
                ? `${WEBSITE_CONTEXT}\n\nRelevant website search results:\n${searchContext}`
                : WEBSITE_CONTEXT,
            },
            { role: 'user', content: cleanPrompt },
          ],
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const content = data.choices?.[0]?.message?.content?.trim();
        if (content) return { answer: content, provider: 'openai' };
      } else {
        console.error(`[AI Website Assistant] Provider returned HTTP ${res.status}.`);
      }
    } catch (err) {
      console.error('[AI Website Assistant] External provider call failed, using website FAQ fallback:', err);
    }
  }

  const question = cleanPrompt.toLowerCase();
  const pageGuide = WEBSITE_PAGE_GUIDES.find((guide) => guide.match.test(question));
  let answer = 'I can help with the academy’s courses, admissions, batches, contact details, and website pages. For a specific question not covered here, please contact us at +91 95974 37333 or visit /contact.';

  if (/address|location|map|directions|where.*(?:located|academy|centre|center)|(?:academy|centre|center).*(?:where|located)/.test(question)) {
    answer = 'Global Minds Academy is at Perumbakkam Main Road, near Perumbakkam Bus Terminus, Perumbakkam, Chennai – 600 100. Open the location in Google Maps from our /contact page.';
  } else if (/phone|call|whatsapp|email|contact details|contact number|working hours|business hours|when.*open/.test(question)) {
    answer = 'Call or WhatsApp us at +91 95974 37333, or email globalminds.learn@gmail.com. Our listed hours are Monday–Saturday, 8:00 AM–8:00 PM; Sundays are by appointment. You can also use /contact.';
  } else if (/fee|fees|price|cost|tuition amount/.test(question)) {
    answer = 'Fees depend on the programme and batch, and I don’t want to give you an outdated amount. Please contact the academy at +91 95974 37333 or send an enquiry at /contact for current fees.';
  } else if (/admission|enrol|enroll|demo|join|register/.test(question)) {
    answer = 'Visit /admissions to learn about joining, or use /contact to request a free demo class and ask about current availability.';
  } else if (/student|portal|login|account|dashboard/.test(question)) {
    answer = 'Students can sign in to access the learning portal. Use the Login option on the website, or visit /login. If you need help with your account, contact us through /contact.';
  } else if (websiteContext.length > 0) {
    answer = [
      'Here is the most relevant information I found on the website:',
      ...websiteContext.slice(0, 5).map((item) => `• ${item.title}: ${item.description} (${item.href})`),
      'Ask me a more specific follow-up if you need help choosing a course or page.',
    ].join('\n');
  } else if (pageGuide) {
    answer = `You can find information about ${pageGuide.label} on the website here: ${pageGuide.href}. For details that depend on the current programme or your situation, contact us at /contact.`;
  } else if (/course|class|subject|jee|neet|olympiad|language|curriculum|board|batch|online|offline/.test(question)) {
    answer = 'The academy offers school tuition for Classes 6–12, JEE Main, JEE Advanced, NEET UG, Olympiad preparation, and languages, with classes online and at the Perumbakkam centre. Visit /admissions or contact us at /contact to confirm a specific track or schedule.';
  }

  return { answer, provider: 'guided-offline' };
}

export async function generateStudyGuidance(params: {
  mode: 'DOUBT' | 'STUDY_PLAN' | 'FLASHCARDS' | 'WEAKNESS_REVIEW';
  prompt: string;
  subject?: string;
  examCategory?: string;
}): Promise<AiStudyResponse> {
  const cleanPrompt = sanitizeStudentText(params.prompt);
  const apiKey = process.env.OPENAI_API_KEY;

  if (apiKey) {
    try {
      const systemPrompt = `You are an academic tutor for Global Minds Academy (CBSE, IB, IGCSE, JEE, and NEET preparation). Mode: ${params.mode}. Subject: ${params.subject || 'General'}. Exam: ${params.examCategory || 'General'}. Give clear, step-by-step explanations. Never invent official exam dates, cutoffs, or admissions rules.`;

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.3,
          max_tokens: 600,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: cleanPrompt },
          ],
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const content = data.choices?.[0]?.message?.content?.trim();
        if (content) {
          return {
            answer: content,
            provider: 'openai',
            disclaimer: EDUCATIONAL_DISCLAIMER,
          };
        }
      }
    } catch (err) {
      console.error('[AI Service] External provider call failed, using deterministic fallback:', err);
    }
  }

  // Deterministic curriculum-aligned guidance fallback
  const subjectLabel = params.subject || 'your chosen subject';
  const examLabel = params.examCategory || 'your target exam';

  let guidance = '';
  if (params.mode === 'STUDY_PLAN') {
    guidance = [
      `Recommended Weekly Study Framework (${examLabel} — ${subjectLabel}):`,
      `1. Concept Block (60 min/day): Read NCERT / board textbook theory and derive key formulas rather than memorising.`,
      `2. Daily Practice Problems (45 min/day): Solve 15-20 graded questions (Easy -> Medium -> Hard) on the day's topic.`,
      `3. Error Notebook Review (20 min/day): Re-solve missed questions from your Error Notebook without looking at the solution.`,
      `4. Weekend Assessment: Take a timed 45-60 minute Subject Test in the Practice Hub and review accuracy vs. time per question.`,
    ].join('\n');
  } else if (params.mode === 'FLASHCARDS') {
    guidance = [
      `Active-Recall Flashcard Template for ${subjectLabel}:`,
      `- Card 1 (Core Definition & Units): State the fundamental law/concept in 2 lines and list SI units & boundary conditions.`,
      `- Card 2 (Key Formula & Conditions): Write the primary equation and note when assumptions (e.g., ideal, frictionless, STP) apply.`,
      `- Card 3 (Common Mistake Check): Note sign conventions, negative marking traps, or unit conversions often tested in ${examLabel}.`,
    ].join('\n');
  } else if (params.mode === 'WEAKNESS_REVIEW') {
    guidance = [
      `Targeted Improvement Plan for ${subjectLabel}:`,
      `1. Break the weak chapter into 3 subtopics and attempt a 10-question Chapter Drill on one subtopic at a time.`,
      `2. Track whether mistakes come from conceptual gaps, formula recall, or calculation/time pressure.`,
      `3. Book a 1:1 doubt slot with your subject faculty via the Doubts section for any concept under 60% accuracy.`,
    ].join('\n');
  } else {
    guidance = [
      `Structured Problem-Solving Steps for "${cleanPrompt.slice(0, 120)}":`,
      `1. Identify what is given (values, units, constraints) and what needs to be found.`,
      `2. Recall the governing principle/theorem in ${subjectLabel} and verify applicability conditions.`,
      `3. Solve symbolically first before substituting numerical values, and check dimensional consistency.`,
      `4. Submit this question in the Doubts queue if you want a faculty member to review your exact worked steps.`,
    ].join('\n');
  }

  return {
    answer: guidance,
    provider: 'guided-offline',
    disclaimer: EDUCATIONAL_DISCLAIMER,
  };
}