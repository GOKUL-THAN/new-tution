'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ReviewButtons({ id }: { id: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');

  const review = async (decision: 'APPROVED' | 'REJECTED') => {
    setBusy(true); setError('');
    const res = await fetch('/api/admin/change-requests', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, decision, note: note || undefined }) });
    setBusy(false);
    if (!res.ok) { setError((await res.json().catch(() => ({}))).error || 'Failed'); return; }
    router.refresh();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional note to the teacher" className="input-field w-64" />
      <button disabled={busy} className="btn-primary" onClick={() => review('APPROVED')}>Approve &amp; apply</button>
      <button disabled={busy} className="btn-secondary" onClick={() => review('REJECTED')}>Reject</button>
      {error && <span role="alert" className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
