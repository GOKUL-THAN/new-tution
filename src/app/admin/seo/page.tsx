import { getSeoSnapshot, getPageInventory, getSetupChecks, monthRange } from '@/lib/seoReport';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'SEO & Visibility — Admin', robots: { index: false, follow: false } };

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="card p-5"><h2 className="mb-3 font-display font-bold text-slate-900">{title}</h2>{children}</section>;
}

export default async function SeoDashboard({ searchParams }: { searchParams?: { month?: string } }) {
  const { from, to, label } = monthRange(searchParams?.month);
  const [snap, checks, inventory] = await Promise.all([
    getSeoSnapshot(from, to).catch(() => null),
    Promise.resolve(getSetupChecks()),
    Promise.resolve(getPageInventory()),
  ]);
  const issues = inventory.filter((p) => !p.titleOk || !p.descOk);

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <h1>SEO &amp; Visibility</h1>
        <p className="admin-subtitle">Setup status, metadata health and where enquiries come from. Rankings and impressions live in Google Search Console and GA4, which this page links to rather than imitates.</p>
      </div>

      <Card title="Setup checklist">
        <ul className="space-y-2 text-sm">
          {checks.map((c) => (
            <li key={c.label} className="flex gap-3"><span aria-hidden="true">{c.ok ? '✅' : '⚠️'}</span><span><strong>{c.label}</strong> — {c.ok ? 'configured' : c.detail}</span></li>
          ))}
          <li className="flex gap-3"><span aria-hidden="true">🔗</span><span>Sitemap: <a className="underline" href={`${SITE_URL}/sitemap.xml`} target="_blank" rel="noopener noreferrer">{SITE_URL}/sitemap.xml</a> · Robots: <a className="underline" href={`${SITE_URL}/robots.txt`} target="_blank" rel="noopener noreferrer">robots.txt</a> · AI summary: <a className="underline" href={`${SITE_URL}/llms.txt`} target="_blank" rel="noopener noreferrer">llms.txt</a></span></li>
        </ul>
      </Card>

      <Card title={`Enquiries by channel — ${label}`}>
        <form className="mb-4 flex items-center gap-2 text-sm"><label htmlFor="month">Month</label><input id="month" name="month" type="month" defaultValue={label} className="rounded border border-slate-300 px-2 py-1" /><button className="rounded bg-slate-900 px-3 py-1 text-white">Show</button>
          <a className="ml-auto underline" href={`/api/admin/seo/report?month=${label}`}>Download monthly report</a></form>
        {!snap ? <p className="text-sm text-slate-500">Could not load enquiries.</p> : (
          <>
            <div className="grid gap-3 sm:grid-cols-4">
              {[['Total enquiries', snap.totalEnquiries], ['From search engines', snap.organic], ['From AI assistants', snap.ai], ['Before tracking began', snap.untracked]].map(([k, v]) => (
                <div key={String(k)} className="rounded-xl bg-slate-50 p-4"><p className="text-2xl font-bold text-slate-900">{v}</p><p className="text-xs text-slate-500">{k}</p></div>
              ))}
            </div>
            {snap.channels.length > 0 ? (
              <table className="mt-4 w-full text-sm"><thead><tr className="text-left text-slate-500"><th className="py-1">Channel</th><th>Enquiries</th></tr></thead><tbody>{snap.channels.map((c) => <tr key={c.channel} className="border-t"><td className="py-1">{c.channel}</td><td>{c.enquiries}</td></tr>)}</tbody></table>
            ) : <p className="mt-4 text-sm text-slate-500">No attributed enquiries in this month yet. New enquiries record their channel automatically.</p>}
            {snap.landingPages.length > 0 && (
              <>
                <h3 className="mt-5 text-sm font-bold">Pages that started organic enquiries</h3>
                <ul className="mt-1 text-sm">{snap.landingPages.map((p) => <li key={p.path}>{p.path} — {p.enquiries}</li>)}</ul>
              </>
            )}
          </>
        )}
      </Card>

      <Card title="Metadata health — landing pages and articles">
        <p className="mb-3 text-sm text-slate-600">{inventory.length} pages checked, {issues.length} to review. Lengths are a guide: search engines truncate by pixel width.</p>
        <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-slate-500"><th className="py-1">Page</th><th>Type</th><th>Title</th><th>Description</th></tr></thead><tbody>
          {inventory.map((p) => (
            <tr key={p.path} className="border-t align-top"><td className="py-1 pr-3">{p.path}</td><td className="pr-3">{p.kind}</td><td className="pr-3">{p.title.length} {p.titleOk ? '✅' : '⚠️'}</td><td>{p.description.length} {p.descOk ? '✅' : '⚠️'}</td></tr>
          ))}
        </tbody></table></div>
      </Card>

      <Card title="Measuring search and AI visibility honestly">
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li><strong>Google Search Console</strong>: queries, impressions, clicks and average position per page. This is the source of truth for rankings.</li>
          <li><strong>GA4</strong>: organic sessions and engagement. Mark form submissions as key events.</li>
          <li><strong>Google Business Profile</strong>: Insights for Maps views, calls and direction requests.</li>
          <li><strong>AI assistants</strong>: each month ask ChatGPT, Gemini, Perplexity and Claude the same 10 parent questions (for example “best tuition centre near Perumbakkam”) and record whether the academy is mentioned and cited. No tool can guarantee a recommendation.</li>
        </ul>
      </Card>
    </div>
  );
}
