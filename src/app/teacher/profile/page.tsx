'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function TeacherProfilePage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    qualification: '',
    experience: '',
    subjects: '',
    bio: '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch('/api/teacher/profile')
      .then((r) => r.json())
      .then((d) => {
        if (d.teacher) {
          setForm({
            firstName: d.teacher.user.firstName || '',
            lastName: d.teacher.user.lastName || '',
            phone: d.teacher.user.phone || '',
            qualification: d.teacher.qualification || '',
            experience: d.teacher.experience || '',
            subjects: (d.teacher.subjects || []).join(', '),
            bio: d.teacher.user.bio || '',
          });
        }
      });
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const res = await fetch('/api/teacher/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        subjects: form.subjects.split(',').map((s) => s.trim()).filter(Boolean),
      }),
    });
    if (res.ok) setSaved(true);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Faculty Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your academic credentials and subject expertise.</p>
      </div>

      <form onSubmit={save} className="card p-6 space-y-4">
        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Profile saved.
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-4">
          <input required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="First name" className="input-field py-2 text-sm" />
          <input required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Last name" className="input-field py-2 text-sm" />
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" className="input-field py-2 text-sm" />
          <input value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} placeholder="Qualification (e.g. M.Sc. Physics)" className="input-field py-2 text-sm" />
          <input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="Experience" className="input-field py-2 text-sm" />
          <input value={form.subjects} onChange={(e) => setForm({ ...form, subjects: e.target.value })} placeholder="Subjects (comma-separated)" className="input-field py-2 text-sm" />
        </div>
        <textarea rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Faculty bio..." className="input-field text-sm" />
        <button type="submit" className="btn-primary px-6 py-2.5 text-sm">Save Profile</button>
      </form>
    </div>
  );
}
