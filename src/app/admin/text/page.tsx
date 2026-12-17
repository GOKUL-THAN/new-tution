import PageTextEditor from '@/components/admin/PageTextEditor';

export const metadata = { title: 'Page Text — Admin', robots: { index: false, follow: false } };

export default function AdminPageTextPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1>Page Text</h1>
        <p className="admin-subtitle">Change the wording on any public page. The same sentence used on several pages changes everywhere.</p>
      </div>
      <PageTextEditor />
    </div>
  );
}
