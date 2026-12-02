'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck } from 'lucide-react';

interface NotifItem {
  id: string;
  title: string;
  message: string;
  type: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}

export default function StudentNotificationsPage() {
  const [items, setItems] = useState<NotifItem[]>([]);

  const load = async () => {
    const res = await fetch('/api/notifications');
    if (res.ok) {
      const data = await res.json();
      setItems(data.notifications || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const markAll = async () => {
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ markAllRead: true }),
    });
    load();
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">Academic, exam, assignment, and fee updates.</p>
        </div>
        <button type="button" onClick={markAll} className="btn-secondary text-xs px-4 py-2">
          <CheckCheck className="w-4 h-4" /> Mark All Read
        </button>
      </div>

      {items.length === 0 ? (
        <div className="card p-10 text-center text-gray-500">
          <Bell className="w-10 h-10 text-brand-600 mx-auto mb-3" />
          You have no notifications yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <div key={n.id} className={`card p-5 flex items-start justify-between gap-4 ${n.isRead ? 'opacity-75' : 'border-l-4 border-l-brand-600'}`}>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-sm text-gray-900">{n.title}</h2>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{n.type}</span>
                </div>
                <p className="text-xs text-gray-600 mt-1">{n.message}</p>
                {n.link && (
                  <Link href={n.link} className="text-xs font-semibold text-brand-700 hover:underline mt-2 inline-block">
                    Open →
                  </Link>
                )}
              </div>
              <span className="text-[11px] text-gray-400 shrink-0">
                {new Date(n.createdAt).toLocaleDateString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
