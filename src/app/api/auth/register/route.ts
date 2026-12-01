import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  void request;
  return NextResponse.json(
    { error: 'Public account registration is disabled.' },
    { status: 410 }
  );
}
