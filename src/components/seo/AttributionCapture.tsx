'use client';

import { useEffect } from 'react';
import { captureAttribution } from '@/lib/attribution';

/** Records the first-touch channel of a visit (once per browser session) for enquiry attribution. */
export default function AttributionCapture() {
  useEffect(() => { captureAttribution(); }, []);
  return null;
}
