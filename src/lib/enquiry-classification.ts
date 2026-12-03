export const ENQUIRY_CLASSIFICATIONS = [
  { value: 'FEES', label: 'Fees & Payments' },
  { value: 'ADMISSIONS', label: 'Admissions' },
  { value: 'SCHEDULE', label: 'Class Schedule' },
  { value: 'ONLINE_CLASSES', label: 'Online Classes' },
  { value: 'COUNSELLING', label: 'Counselling' },
  { value: 'JEE_PREPARATION', label: 'JEE Preparation' },
  { value: 'NEET_PREPARATION', label: 'NEET Preparation' },
  { value: 'OLYMPIAD_PREPARATION', label: 'Olympiad Preparation' },
  { value: 'LANGUAGE_CLASSES', label: 'Language Classes' },
  { value: 'SCHOOL_TUITION', label: 'School Tuition' },
  { value: 'GENERAL', label: 'General Enquiry' },
] as const;

export type EnquiryClassification = (typeof ENQUIRY_CLASSIFICATIONS)[number]['value'];
export const ENQUIRY_CLASSIFICATION_VALUES = ENQUIRY_CLASSIFICATIONS.map(
  ({ value }) => value,
) as [EnquiryClassification, ...EnquiryClassification[]];

const classificationRules: Array<{ value: EnquiryClassification; pattern: RegExp }> = [
  { value: 'FEES', pattern: /\b(fee|fees|price|pricing|cost|payment|refund)\b/ },
  { value: 'ADMISSIONS', pattern: /\b(admission|admissions|enrol|enroll|enrollment|registration|apply|application|demo class)\b/ },
  { value: 'SCHEDULE', pattern: /\b(schedule|timing|timetable|time table|batch|weekday|weekend|availability)\b/ },
  { value: 'ONLINE_CLASSES', pattern: /\b(online|remote|virtual|zoom)\b/ },
  { value: 'COUNSELLING', pattern: /\b(counselling|counseling|guidance|career advice)\b/ },
  { value: 'JEE_PREPARATION', pattern: /\bjee\b/ },
  { value: 'NEET_PREPARATION', pattern: /\bneet\b/ },
  { value: 'OLYMPIAD_PREPARATION', pattern: /\bolympiad(s)?\b/ },
  { value: 'LANGUAGE_CLASSES', pattern: /\b(language|english|tamil|japanese|german|french)\b/ },
  { value: 'SCHOOL_TUITION', pattern: /\b(school tuition|cbse|icse|samacheer|matriculation|class\s*[6-9]|class\s*1[0-2])\b/ },
];

export function classifyEnquiry(enquiry: {
  interest?: string | null;
  message?: string | null;
}): EnquiryClassification {
  const text = `${enquiry.interest ?? ''} ${enquiry.message ?? ''}`.toLowerCase();
  return classificationRules.find(({ pattern }) => pattern.test(text))?.value ?? 'GENERAL';
}
