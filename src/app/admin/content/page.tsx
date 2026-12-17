import ContentEditor from '@/components/admin/ContentEditor';

export const metadata = { title: 'Website Content — Admin', robots: { index: false, follow: false } };

export default function AdminContentPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1>Website Content</h1>
        <p className="admin-subtitle">Edit what visitors see on the home page.</p>
      </div>
      <ContentEditor group="home" />
    </div>
  );
}
