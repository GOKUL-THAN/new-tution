'use client';

import { useEffect, useState } from 'react';
import { User, Download, CheckCircle2, Loader2 } from 'lucide-react';

export default function StudentProfilePage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    stream: '',
    school: '',
    city: '',
    guardianName: '',
    guardianPhone: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    fetch('/api/student/profile')
      .then((r) => r.json())
      .then((d) => {
        if (d.profile) {
          setForm({
            firstName: d.profile.firstName || '',
            lastName: d.profile.lastName || '',
            email: d.profile.email || '',
            phone: d.profile.phone || '',
            stream: d.profile.studentProfile?.stream || '',
            school: d.profile.studentProfile?.school || '',
            city: d.profile.studentProfile?.city || '',
            guardianName: d.profile.studentProfile?.guardianName || '',
            guardianPhone: d.profile.studentProfile?.guardianPhone || '',
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      const res = await fetch('/api/student/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) setSavedMsg('Profile updated successfully.');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async () => {
    const res = await fetch('/api/student/profile?export=dpdp');
    if (!res.ok) return;
    const data = await res.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'global-minds-student-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <div className="card p-10 text-center"><Loader2 className="w-6 h-6 animate-spin text-brand-600 mx-auto" /></div>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Student Profile &amp; Data Privacy</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your academic details and download your personal learning records (DPDP).</p>
        </div>
        <button type="button" onClick={handleExport} className="btn-secondary text-xs px-4 py-2">
          <Download className="w-4 h-4" /> Export My Data (JSON)
        </button>
      </div>

      <form onSubmit={handleSave} className="card p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
          <User className="w-4 h-4 text-brand-600" /> {form.email}
        </div>

        {savedMsg && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {savedMsg}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">First Name</label>
            <input required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="input-field py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Last Name</label>
            <input required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="input-field py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Phone</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Target Stream / Exam</label>
            <input value={form.stream} onChange={(e) => setForm({ ...form, stream: e.target.value })} className="input-field py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">School</label>
            <input value={form.school} onChange={(e) => setForm({ ...form, school: e.target.value })} className="input-field py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">City</label>
            <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-field py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Parent / Guardian Name</label>
            <input value={form.guardianName} onChange={(e) => setForm({ ...form, guardianName: e.target.value })} className="input-field py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Parent / Guardian Phone</label>
            <input value={form.guardianPhone} onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })} className="input-field py-2 text-sm" />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary px-6 py-2.5 text-sm">
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>

      <div className="card p-6 border-rose-200 bg-rose-50/40 space-y-3">
        <h2 className="text-sm font-display font-bold text-rose-900">Data Privacy &amp; Erasure (DPDP Act)</h2>
        <p className="text-xs text-rose-800 leading-relaxed">
          You may export a copy of your personal and academic records above or request account deactivation and erasure review.
          Financial/audit records are retained only as required by applicable educational and statutory regulations.
        </p>
        <button
          type="button"
          onClick={async () => {
            if (!window.confirm('Submit a DPDP account deactivation request and sign out?')) return;
            const res = await fetch('/api/student/profile', { method: 'DELETE' });
            if (res.ok) window.location.href = '/login';
          }}
          className="px-4 py-2 rounded-xl border border-rose-300 bg-white text-rose-700 text-xs font-semibold hover:bg-rose-50"
        >
          Request Account Deactivation &amp; Erasure
        </button>
      </div>
    </div>
  );
}
