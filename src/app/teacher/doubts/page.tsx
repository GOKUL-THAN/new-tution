'use client';

import { useEffect, useState } from 'react';
import { HelpCircle, Send } from 'lucide-react';

interface DoubtItem {
  id: string;
  title: string;
  description: string;
  subjectName: string | null;
  status: string;
  user: { firstName: string; lastName: string };
  replies: { id: string; content: string; user: { firstName: string; lastName: string } }[];
}

export default function TeacherDoubtsPage() {
  const [doubts, setDoubts] = useState<DoubtItem[]>([]);
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const load = async () => {
    const res = await fetch('/api/teacher/doubts');
    if (res.ok) {
      const data = await res.json();
      setDoubts(data.doubts || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const sendReply = async (doubtId: string) => {
    const content = replyText[doubtId]?.trim();
    if (!content) return;
    const res = await fetch('/api/teacher/doubts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ doubtId, content, resolve: true }),
    });
    if (res.ok) {
      setReplyText((prev) => ({ ...prev, [doubtId]: '' }));
      load();
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Student Doubt Resolution Queue</h1>
        <p className="text-sm text-gray-500 mt-1">Review student questions and post clear explanations.</p>
      </div>

      {doubts.length === 0 ? (
        <div className="card p-10 text-center text-gray-500">
          <HelpCircle className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
          No doubts in the queue right now.
        </div>
      ) : (
        <div className="space-y-4">
          {doubts.map((d) => (
            <div key={d.id} className="card p-5 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-900">{d.title} · {d.subjectName || 'General'}</span>
                <span className="badge-primary text-[11px]">{d.status}</span>
              </div>
              <p className="text-xs text-gray-500">Asked by {d.user.firstName} {d.user.lastName}</p>
              <p className="text-sm text-gray-800">{d.description}</p>
              {d.replies.map((r) => (
                <div key={r.id} className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-xs">
                  <strong>{r.user.firstName}:</strong> {r.content}
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <input
                  value={replyText[d.id] || ''}
                  onChange={(e) => setReplyText({ ...replyText, [d.id]: e.target.value })}
                  placeholder="Write explanation / reply..."
                  className="input-field py-2 text-xs flex-1"
                />
                <button type="button" onClick={() => sendReply(d.id)} className="btn-primary py-2 px-4 text-xs">
                  <Send className="w-3.5 h-3.5" /> Reply &amp; Resolve
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
