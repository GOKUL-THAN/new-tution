import prisma from '@/lib/db';
import { SITE_URL } from '@/lib/seo';
import { SUBJECT_PAGES } from '@/data/seo/subjects';
import { AREA_PAGES } from '@/data/seo/areas';
import { BLOG_POSTS } from '@/data/blog/posts';

export interface PageHealth { path: string; title: string; description: string; titleOk: boolean; descOk: boolean; kind: string }

// Google truncates by pixel width, not characters; these character ranges are practical guides, not rules.
const TITLE_MAX = 70;
const DESC_MIN = 70;
const DESC_MAX = 170;

/** Metadata health for pages whose copy lives in data files (the rest are covered by the crawl checks in docs/SEO_STRATEGY.md). */
export function getPageInventory(): PageHealth[] {
  const rows: Omit<PageHealth, 'titleOk' | 'descOk'>[] = [
    ...SUBJECT_PAGES.map((s) => ({ path: `/tuition/${s.slug}`, title: s.metaTitle, description: s.metaDescription, kind: 'Subject' })),
    ...AREA_PAGES.map((a) => ({ path: `/tuition-centre/${a.slug}`, title: a.metaTitle, description: a.metaDescription, kind: 'Local' })),
    ...BLOG_POSTS.map((p) => ({ path: `/blog/${p.slug}`, title: p.title, description: p.description, kind: 'Article' })),
  ];
  return rows.map((r) => ({
    ...r,
    titleOk: r.title.length > 0 && r.title.length <= TITLE_MAX + 25,
    descOk: r.description.length >= DESC_MIN && r.description.length <= DESC_MAX,
  }));
}

export interface ChannelRow { channel: string; enquiries: number }

export interface SeoSnapshot {
  from: Date;
  to: Date;
  totalEnquiries: number;
  organic: number;
  ai: number;
  channels: ChannelRow[];
  landingPages: { path: string; enquiries: number }[];
  untracked: number;
}

/** Enquiries grouped by the channel recorded at submit time (see src/lib/attribution.ts). */
export async function getSeoSnapshot(from: Date, to: Date): Promise<SeoSnapshot> {
  const rows = await prisma.enquiry.findMany({ where: { createdAt: { gte: from, lt: to } }, select: { source: true } });
  const channels = new Map<string, number>();
  const pages = new Map<string, number>();
  let untracked = 0;
  for (const r of rows) {
    const [, channel, path] = (r.source ?? 'WEBSITE').split('|');
    if (!channel) { untracked++; continue; }
    channels.set(channel, (channels.get(channel) ?? 0) + 1);
    if (path && channel.startsWith('organic')) pages.set(path, (pages.get(path) ?? 0) + 1);
  }
  const sum = (prefix: string) => Array.from(channels).filter(([k]) => k.startsWith(prefix)).reduce((a, [, n]) => a + n, 0);
  return {
    from, to,
    totalEnquiries: rows.length,
    organic: sum('organic'),
    ai: sum('ai-'),
    channels: Array.from(channels).map(([channel, enquiries]) => ({ channel, enquiries })).sort((a, b) => b.enquiries - a.enquiries),
    landingPages: Array.from(pages).map(([path, enquiries]) => ({ path, enquiries })).sort((a, b) => b.enquiries - a.enquiries).slice(0, 15),
    untracked,
  };
}

export interface SetupCheck { label: string; ok: boolean; detail: string }

export function getSetupChecks(): SetupCheck[] {
  const host = (() => { try { return new URL(SITE_URL).hostname; } catch { return ''; } })();
  return [
    { label: 'Production domain', ok: !!host && !host.endsWith('vercel.app') && host !== 'localhost', detail: host ? `NEXT_PUBLIC_APP_URL is ${SITE_URL}. A custom domain you own is better for long-term rankings and Google Business Profile.` : 'NEXT_PUBLIC_APP_URL is not set.' },
    { label: 'Google Analytics 4', ok: !!process.env.NEXT_PUBLIC_GA_ID, detail: 'Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) to start collecting visits.' },
    { label: 'Google Search Console', ok: !!process.env.NEXT_PUBLIC_GSC_VERIFICATION, detail: 'Set NEXT_PUBLIC_GSC_VERIFICATION to the HTML-tag token, then submit /sitemap.xml in Search Console.' },
  ];
}

export function monthRange(month?: string | null): { from: Date; to: Date; label: string } {
  const now = new Date();
  const m = month && /^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? month : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const [y, mo] = m.split('-').map(Number);
  return { from: new Date(Date.UTC(y, mo - 1, 1)), to: new Date(Date.UTC(y, mo, 1)), label: m };
}
