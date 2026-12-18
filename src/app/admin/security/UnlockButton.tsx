'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UnlockButton({ userId }: { userId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button disabled={busy} className="btn-secondary" onClick={async () => {
      setBusy(true);
      await fetch(`/api/admin/users/${userId}/actions`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'unlock' }) });
      setBusy(false); router.refresh();
    }}>Unlock</button>
  );
}
