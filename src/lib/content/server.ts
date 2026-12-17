import { cache } from 'react';
import prisma from '@/lib/db';
import { CONTENT_SECTIONS, DEFAULT_CONTACT, getSection, type ContactDetails, type ContentItem } from './schema';

export const configKey = (key: string) => `content.${key}`;

/** All saved sections, falling back to defaults for those never saved. */
export const getAllContent = cache(async (): Promise<Record<string, ContentItem[]>> => {
  const content = Object.fromEntries(CONTENT_SECTIONS.map((s) => [s.key, s.defaults]));
  try {
    const rows = await prisma.siteConfig.findMany({ where: { key: { startsWith: 'content.' } } });
    for (const row of rows) {
      const key = row.key.slice('content.'.length);
      if (getSection(key) && Array.isArray(row.value)) content[key] = row.value as ContentItem[];
    }
  } catch (error) {
    console.error('[content] Using default website content:', error);
  }
  return content;
});

export async function getContent(key: string): Promise<ContentItem[]> {
  return (await getAllContent())[key] ?? [];
}

export async function getContact(): Promise<ContactDetails> {
  return { ...DEFAULT_CONTACT, ...(await getContent('contact'))[0] };
}

export const TEXT_KEY = 'text.overrides';

/** Page wording changed in admin, keyed by the original text. */
export const getTextOverrides = cache(async (): Promise<Record<string, string>> => {
  try {
    const row = await prisma.siteConfig.findUnique({ where: { key: TEXT_KEY } });
    return row && row.value && typeof row.value === 'object' && !Array.isArray(row.value)
      ? (row.value as Record<string, string>)
      : {};
  } catch (error) {
    console.error('[content] Using original page text:', error);
    return {};
  }
});
