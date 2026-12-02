'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Settings } from 'lucide-react';

const DEFAULT_KEYS = [
  'academy_name',
  'academy_tagline',
  'contact_email',
  'contact_phone',
  'address',
  'enable_public_registration',
  'enable_payments',
  'enable_ai_tutor',
];

export default function AdminSettingsPage() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch('/api/admin/cms')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.siteConfigs) {
          const map: Record<string, string> = {};
          for (const c of d.siteConfigs) {
            map[c.key] = typeof c.value === 'string' ? c.value : JSON.stringify(c.value);
          }
          setValues(map);
        }
      });
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const configs = DEFAULT_KEYS.map((key) => ({
      key,
      value: values[key] ?? '',
    }));
    const res = await fetch('/api/admin/cms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'SAVE_SITE_CONFIG', configs }),
    });
    if (res.ok) setSaved(true);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900 flex items-center gap-2">
          <Settings className="w-6 h-6 text-brand-600" /> Site Configuration
        </h1>
        <p className="text-sm text-gray-500 mt-1">Manage academy details and platform feature flags stored in SiteConfig.</p>
      </div>

      <form onSubmit={save} className="card p-6 space-y-4">
        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Configuration saved to database.
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          {DEFAULT_KEYS.map((key) => (
            <div key={key}>
              <label className="block text-xs font-mono font-semibold text-gray-700 mb-1">{key}</label>
              <input
                value={values[key] ?? ''}
                onChange={(e) => setValues((prev) => ({ ...prev, [key]: e.target.value }))}
                placeholder={`Set ${key}`}
                className="input-field py-2 text-sm"
              />
            </div>
          ))}
        </div>

        <button type="submit" className="btn-primary px-6 py-2.5 text-sm">Save Configuration</button>
      </form>
    </div>
  );
}
