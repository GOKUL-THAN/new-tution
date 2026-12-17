import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import prisma from '@/lib/db';
import { requirePermission } from '@/lib/auth';
import { CONTENT_SECTIONS, cleanContent, getSection } from '@/lib/content/schema';
import { configKey, getAllContent } from '@/lib/content/server';

export const dynamic = 'force-dynamic';

function failure(error: unknown) {
  if (error instanceof Error && (error.message === 'UNAUTHORIZED' || error.message === 'FORBIDDEN')) {
    return NextResponse.json({ error: 'You do not have permission to edit this.' }, { status: error.message === 'UNAUTHORIZED' ? 401 : 403 });
  }
  console.error('Admin content error:', error);
  return NextResponse.json({ error: 'Could not complete the request.' }, { status: 500 });
}

export async function GET() {
  try {
    await requirePermission('cms:manage');
    const content = await getAllContent();
    return NextResponse.json({ content: Object.fromEntries(CONTENT_SECTIONS.map((s) => [s.key, content[s.key]])) });
  } catch (error) {
    return failure(error);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const section = getSection(String(body?.key));
    if (!section) return NextResponse.json({ error: 'Unknown section.' }, { status: 400 });

    const admin = await requirePermission(section.group === 'business' ? 'settings:manage' : 'cms:manage');
    const result = cleanContent(section, body.items);
    if ('error' in result) return NextResponse.json({ error: result.error }, { status: 400 });

    await prisma.siteConfig.upsert({
      where: { key: configKey(section.key) },
      create: { key: configKey(section.key), value: result.items },
      update: { value: result.items },
    });
    await prisma.auditLog
      .create({ data: { userId: admin.id, action: 'UPDATE_SITE_CONTENT', entity: 'SiteConfig', entityId: section.key } })
      .catch(() => {});

    // Rebuild cached public pages so the change shows immediately.
    revalidatePath('/', 'layout');
    return NextResponse.json({ items: result.items });
  } catch (error) {
    return failure(error);
  }
}
