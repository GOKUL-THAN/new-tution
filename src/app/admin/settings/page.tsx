import ContentEditor from '@/components/admin/ContentEditor';

export const metadata = { title: 'Site Settings — Admin', robots: { index: false, follow: false } };

export default function AdminSettingsPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1>Site Settings</h1>
        <p className="admin-subtitle">Your academy&apos;s contact details, used across the website.</p>
      </div>
      <ContentEditor group="business" />
    </div>
  );
}
