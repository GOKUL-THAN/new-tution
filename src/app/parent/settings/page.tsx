'use client';

import { useEffect, useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

interface ContactUser {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
}

interface MessageItem {
  id: string;
  subject: string;
  body: string;
  createdAt: string;
  sender: { firstName: string; lastName: string; role: string };
  receiver: { firstName: string; lastName: string; role: string };
}

export default function ParentSettingsPage() {
  const [contacts, setContacts] = useState<ContactUser[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [receiverId, setReceiverId] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [sent, setSent] = useState(false);

  const load = async () => {
    const res = await fetch('/api/parent/messages');
    if (res.ok) {
      const data = await res.json();
      setContacts(data.contacts || []);
      setMessages(data.messages || []);
      if (!receiverId && data.contacts?.[0]?.id) setReceiverId(data.contacts[0].id);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSent(false);
    const res = await fetch('/api/parent/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ receiverId, subject, body }),
    });
    if (res.ok) {
      setSent(true);
      setSubject('');
      setBody('');
      load();
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Faculty Communication &amp; Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Message your child&apos;s teachers or academic administrators directly.</p>
      </div>

      <form onSubmit={sendMessage} className="card p-6 space-y-3">
        <h2 className="font-display font-bold text-sm text-gray-900">Send a Message to Faculty / Admin</h2>
        {sent && (
          <p className="text-xs text-emerald-700 bg-emerald-50 p-2.5 rounded-lg flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Message sent!
          </p>
        )}
        <select required value={receiverId} onChange={(e) => setReceiverId(e.target.value)} className="input-field py-2 text-sm">
          <option value="">Select recipient...</option>
          {contacts.map((c) => (
            <option key={c.id} value={c.id}>{c.firstName} {c.lastName} ({c.role.replace(/_/g, ' ')})</option>
          ))}
        </select>
        <input required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="input-field py-2 text-sm" />
        <textarea required rows={3} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write your message..." className="input-field text-sm" />
        <button type="submit" className="btn-primary text-xs px-5 py-2.5"><Send className="w-3.5 h-3.5" /> Send Message</button>
      </form>

      <div className="card p-5 space-y-3">
        <h2 className="font-display font-bold text-sm text-gray-900">Message History</h2>
        {messages.length === 0 ? (
          <p className="text-xs text-gray-500">No messages exchanged yet.</p>
        ) : (
          <div className="space-y-2">
            {messages.map((m) => (
              <div key={m.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <p className="font-bold text-gray-900">{m.subject}</p>
                <p className="text-gray-500">From {m.sender.firstName} to {m.receiver.firstName} · {new Date(m.createdAt).toLocaleDateString('en-IN')}</p>
                <p className="text-gray-700 mt-1">{m.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
