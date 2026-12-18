import { NextRequest, NextResponse } from 'next/server';
import { requirePermission } from '@/lib/auth';
import { apiError } from '@/lib/apiAuth';
import { getPageInventory, getSeoSnapshot, getSetupChecks, monthRange } from '@/lib/seoReport';

export const dynamic = 'force-dynamic';

/** Monthly SEO report as Markdown. Search Console / GA4 figures are added by hand from those tools. */
export async function GET(request: NextRequest) {
  try {
    await requirePermission('monitoring:read');
    const { from, to, label } = monthRange(new URL(request.url).searchParams.get('month'));
    const snap = await getSeoSnapshot(from, to);
    const inventory = getPageInventory();
    const lines = [
      `# SEO report — ${label}`,
      '',
      '## Enquiries',
      `- Total: ${snap.totalEnquiries}`,
      `- From search engines: ${snap.organic}`,
      `- From AI assistants: ${snap.ai}`,
      `- Without attribution (submitted before tracking): ${snap.untracked}`,
      '',
      '| Channel | Enquiries |', '|---|---|',
      ...snap.channels.map((c) => `| ${c.channel} | ${c.enquiries} |`),
      '',
      '## Pages that started organic enquiries',
      ...(snap.landingPages.length ? snap.landingPages.map((p) => `- ${p.path}: ${p.enquiries}`) : ['- none this month']),
      '',
      '## Setup',
      ...getSetupChecks().map((c) => `- [${c.ok ? 'x' : ' '}] ${c.label}`),
      '',
      '## Metadata review',
      ...(inventory.filter((p) => !p.titleOk || !p.descOk).map((p) => `- ${p.path}: check title/description length`) || []),
      '',
      '## Fill in from Google tools (not available to this app)',
      '- Search Console: total clicks, impressions, average position, top 10 queries, top 10 pages',
      '- GA4: organic sessions, enquiry-form key events',
      '- Business Profile: calls, direction requests, new reviews',
      '- AI check: 10 parent questions asked in ChatGPT / Gemini / Perplexity / Claude — mentioned? cited?',
      '- Next month: 2 new articles, 1 refreshed page, 1 fix from Search Console',
      '',
    ];
    return new NextResponse(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Content-Disposition': `attachment; filename="seo-report-${label}.md"` } });
  } catch (error) {
    return apiError(error, 'Failed to build report');
  }
}
