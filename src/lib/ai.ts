import { DEFAULT_CONTACT, getSection, type ContactDetails } from './content/schema';

const DEFAULT_FACTS = getSection('assistant')!.defaults[0].facts;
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

/** Swaps the default contact details in assistant text for the ones saved in admin. */
function withContact(text: string, contact: ContactDetails): string {
  return (['phone', 'email', 'address', 'hours'] as const).reduce(
    (result, key) => result.split(DEFAULT_CONTACT[key]).join(contact[key]),
    text,
  );
}

const WEBSITE_RULES = `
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
  contact: ContactDetails = DEFAULT_CONTACT,
  facts: string = DEFAULT_FACTS,
): Promise<AiWebsiteResponse> {
  const websiteFacts = withContact(`${facts}\n${WEBSITE_RULES}`, contact);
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
                ? `${websiteFacts}\n\nRelevant website search results:\n${searchContext}`
                : websiteFacts,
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
    answer = 'Students can sign in to access the learning portal. Use the Student Login link in the website footer, or visit /login. If you need help with your account, contact us through /contact.';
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

  return { answer: withContact(answer, contact), provider: 'guided-offline' };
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