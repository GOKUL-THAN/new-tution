import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import prisma from '@/lib/db';
import { requirePermission } from '@/lib/auth';
import { TEXT_KEY, getTextOverrides } from '@/lib/content/server';
import pageText from '@/lib/content/page-text.json';

export const dynamic = 'force-dynamic';

const KNOWN = new Set(Object.values(pageText).flat());
// null puts the original wording back.
const bodySchema = z.object({ changes: z.record(z.string().max(5000).nullable()) });

function failure(error: unknown) {
  if (error instanceof Error && (error.message === 'UNAUTHORIZED' || error.message === 'FORBIDDEN')) {
    return NextResponse.json({ error: 'You do not have permission to edit this.' }, { status: error.message === 'UNAUTHORIZED' ? 401 : 403 });
  }
  console.error('Admin page text error:', error);
  return NextResponse.json({ error: 'Could not complete the request.' }, { status: 500 });
}

export async function GET() {
  try {
    await requirePermission('cms:manage');
    return NextResponse.json({ overrides: await getTextOverrides() });
  } catch (error) {
    return failure(error);
  }
}

export async function PUT(request: NextRequest) {
  try {
    const admin = await requirePermission('cms:manage');
    const parsed = bodySchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Invalid text.' }, { status: 400 });

    const overrides = { ...(await getTextOverrides()) };
    for (const [original, value] of Object.entries(parsed.data.changes)) {
      if (!KNOWN.has(original)) continue;
      if (value === null || value.trim() === original) delete overrides[original];
      else overrides[original] = value.trim();
    }

    await prisma.siteConfig.upsert({
      where: { key: TEXT_KEY },
      create: { key: TEXT_KEY, value: overrides },
      update: { value: overrides },
    });
    await prisma.auditLog
      .create({ data: { userId: admin.id, action: 'UPDATE_PAGE_TEXT', entity: 'SiteConfig', entityId: TEXT_KEY } })
      .catch(() => {});

    revalidatePath('/', 'layout');
    return NextResponse.json({ overrides });
  } catch (error) {
    return failure(error);
  }
}
