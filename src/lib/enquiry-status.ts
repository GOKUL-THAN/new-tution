export const ENQUIRY_STATUSES = ['NEW', 'CONTACTED', 'COUNSELLING', 'FOLLOW_UP', 'ENROLLED', 'NOT_PROCEEDING', 'CLOSED'] as const;

export const ENQUIRY_STATUS_STYLES: Record<string, string> = {
  NEW: 'bg-blue-100 text-blue-800',
  CONTACTED: 'bg-sky-100 text-sky-800',
  COUNSELLING: 'bg-violet-100 text-violet-800',
  FOLLOW_UP: 'bg-amber-100 text-amber-800',
  ENROLLED: 'bg-emerald-100 text-emerald-800',
  NOT_PROCEEDING: 'bg-rose-100 text-rose-800',
  CLOSED: 'bg-slate-200 text-slate-700',
};

export const ENQUIRY_SOURCE_LABELS: Record<string, string> = {
  WEBSITE: 'Website form',
  CAREER_ASSESSMENT: 'Career assessment',
};

/** Human label for an enquiry source, including the attribution format WEBSITE|channel|landing-path. */
export function enquirySourceLabel(source: string | null | undefined): string {
  const s = source ?? 'WEBSITE';
  const [base, channel, path] = s.split('|');
  const label = ENQUIRY_SOURCE_LABELS[base] ?? base;
  return channel ? `${label} · ${channel}${path ? ` · ${path}` : ''}` : label;
}
