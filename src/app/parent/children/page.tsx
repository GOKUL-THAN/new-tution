'use client';

import { useEffect, useState } from 'react';
import { Users, Plus, CheckCircle2 } from 'lucide-react';

interface ChildLink {
  id: string;
  verified: boolean;
  student: {
    id: string;
    stream: string | null;
    school: string | null;
    user: { firstName: string; lastName: string; email: string };
  };
}

export default function ParentChildrenPage() {
  const [children, setChildren] = useState<ChildLink[]>([]);
  const [studentEmail, setStudentEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    const res = await fetch('/api/parent/children');
    if (res.ok) {
      const data = await res.json();
      setChildren(data.children || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const linkChild = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    setError('');
    const res = await fetch('/api/parent/children', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentEmail }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Could not link child.');
      return;
    }
    setMsg('Child linked successfully!');
    setStudentEmail('');
    load();
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Linked Children</h1>
        <p className="text-sm text-gray-500 mt-1">Connect one or more student accounts to track their learning.</p>
      </div>

      <form onSubmit={linkChild} className="card p-5 space-y-3">
        <h2 className="font-display font-bold text-sm text-gray-900">Link a Child Account</h2>
        {msg && <p className="text-xs text-emerald-700 bg-emerald-50 p-2.5 rounded-lg">{msg}</p>}
        {error && <p className="text-xs text-red-700 bg-red-50 p-2.5 rounded-lg">{error}</p>}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            required
            value={studentEmail}
            onChange={(e) => setStudentEmail(e.target.value)}
            placeholder="Enter student's registered email (e.g. student@demo.com)"
            className="input-field py-2 text-sm flex-1"
          />
          <button type="submit" className="btn-primary py-2.5 px-5 text-xs">
            <Plus className="w-4 h-4" /> Link Child
          </button>
        </div>
      </form>

      <div className="grid sm:grid-cols-2 gap-4">
        {children.map((c) => (
          <div key={c.id} className="card p-5 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{c.student.user.firstName} {c.student.user.lastName}</h3>
              <p className="text-xs text-gray-500">{c.student.user.email}</p>
              {c.student.stream && <p className="text-xs text-brand-700 mt-1">{c.student.stream}</p>}
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold mt-2">
                <CheckCircle2 className="w-3.5 h-3.5" /> Authorised Access
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
