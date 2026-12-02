'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UserRowActions({
  userId,
  currentRole,
  currentStatus,
  canChangeRole,
}: {
  userId: string;
  currentRole: string;
  currentStatus: string;
  canChangeRole: boolean;
}) {
  const router = useRouter();
  const [role, setRole] = useState(currentRole);
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);

  const update = async (next: { role?: string; status?: string }) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      });
      if (res.ok) router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {canChangeRole && (
        <select
          disabled={saving}
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            update({ role: e.target.value });
          }}
          className="rounded-lg border border-gray-200 px-2 py-1 text-xs"
        >
          {[
            'STUDENT',
            'PARENT',
            'TEACHER',
            'MENTOR',
            'ADMISSION_COUNSELLOR',
            'CONTENT_EDITOR',
            'ACADEMIC_ADMIN',
            'FINANCE_ADMIN',
            'SUPER_ADMIN',
          ].map((r) => (
            <option key={r} value={r}>{r.replace(/_/g, ' ')}</option>
          ))}
        </select>
      )}
      <select
        disabled={saving}
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          update({ status: e.target.value });
        }}
        className="rounded-lg border border-gray-200 px-2 py-1 text-xs"
      >
        {['ACTIVE', 'PENDING_VERIFICATION', 'SUSPENDED', 'DEACTIVATED'].map((s) => (
          <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
        ))}
      </select>
    </div>
  );
}
