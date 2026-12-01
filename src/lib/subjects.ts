const SUBJECT_LABELS: Record<string, string> = {
  mathematics: 'Mathematics',
  science: 'Science',
  'social-science': 'Social Science',
  english: 'English',
  hindi: 'Hindi',
  'computer-science': 'Computer Science',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  'history-geography': 'History & Geography',
  history: 'History',
  geography: 'Geography',
  'environmental-science': 'Environmental Science',
  'physical-education': 'Physical Education',
  japanese: 'Japanese',
  german: 'German',
  french: 'French',
  tamil: 'Tamil',
  accountancy: 'Accountancy',
  economics: 'Economics',
  'business-studies': 'Business Studies',
};

export function getSubjectLabel(subjectSlug: string): string {
  return SUBJECT_LABELS[subjectSlug] ?? subjectSlug.replace(/-/g, ' ');
}

export function getCourseSubjectSlug(subjectSlug: string): string {
  return subjectSlug === 'environmental-science' ? 'environmental-studies' : subjectSlug;
}
