/** Small dependency-free charts that render on the server. */

export function BarSeries({ data, tone = 'bg-blue-600', height = 96 }: { data: { label: string; value: number }[]; tone?: string; height?: number }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div>
      <div className="flex items-end gap-1" style={{ height }} role="img" aria-label={data.map((d) => `${d.label}: ${d.value}`).join(', ')}>
        {data.map((d) => (
          <div key={d.label} className="group relative flex h-full flex-1 items-end">
            <div className={`w-full rounded-t ${tone}`} style={{ height: `${Math.max(d.value > 0 ? 6 : 2, (d.value / max) * 100)}%`, opacity: d.value ? 1 : 0.25 }} />
            <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-slate-900 px-1.5 py-0.5 text-[10px] text-white group-hover:block">{d.label}: {d.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-1 text-[9px] text-slate-400">
        {data.map((d, i) => (
          <span key={d.label} className="flex-1 truncate text-center">{data.length > 8 && i % 2 ? '' : d.label}</span>
        ))}
      </div>
    </div>
  );
}

export function Meter({ label, value, note, tone = 'bg-emerald-500' }: { label: string; value: number; note?: string; tone?: string }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="font-bold text-slate-900">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
      </div>
      {note && <p className="mt-1 text-xs text-slate-500">{note}</p>}
    </div>
  );
}

export function Metric({ label, value, note, tone = 'text-slate-900' }: { label: string; value: string | number; note?: string; tone?: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3">
      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{label}</p>
      <p className={`mt-0.5 text-2xl font-display font-black ${tone}`}>{value}</p>
      {note && <p className="text-xs text-slate-500">{note}</p>}
    </div>
  );
}
