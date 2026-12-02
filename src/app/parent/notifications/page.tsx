'use client';

import { useEffect, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';

interface NotifItem {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export default function ParentNotificationsPage() {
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
          <h1 className="text-2xl font-display font-bold text-gray-900">Parent Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">Attendance alerts, progress reports, and fee updates.</p>
        </div>
        <button type="button" onClick={markAll} className="btn-secondary text-xs px-4 py-2">
          <CheckCheck className="w-4 h-4" /> Mark All Read
        </button>
      </div>

      {items.length === 0 ? (
        <div className="card p-10 text-center text-gray-500">
          <Bell className="w-10 h-10 text-amber-600 mx-auto mb-3" />
          No notifications yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <div key={n.id} className={`card p-4 ${n.isRead ? 'opacity-75' : 'border-l-4 border-l-amber-500'}`}>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-900">{n.title}</span>
                <span className="text-gray-400">{new Date(n.createdAt).toLocaleDateString('en-IN')}</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">{n.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
