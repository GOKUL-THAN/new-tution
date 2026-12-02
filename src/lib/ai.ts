export interface AiStudyResponse {
  answer: string;
  provider: 'openai' | 'guided-offline';
  disclaimer: string;
}

const EDUCATIONAL_DISCLAIMER =
  'AI study assistance is provided for conceptual guidance only. Always verify official exam dates, eligibility, and syllabus details from official examination authorities.';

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
      const systemPrompt = `You are an academic tutor for Global Minds Academy (Indian school boards CBSE/ICSE/TN State and JEE/NEET preparation). Mode: ${params.mode}. Subject: ${params.subject || 'General'}. Exam: ${params.examCategory || 'General'}. Give clear, step-by-step explanations. Never invent official exam dates, cutoffs, or admissions rules.`;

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
