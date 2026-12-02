import { getCurrentUser } from '@/lib/auth';
import { getParentLinkedChildren } from '@/lib/parentData';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Fees & Invoices — Parent Portal' };

export default async function ParentFeesPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const links = await getParentLinkedChildren(user.id);

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Fee Details &amp; Payment History</h1>
        <p className="text-sm text-gray-500 mt-1">View fee invoices, scholarships, and receipts for linked children.</p>
      </div>

      {links.map((l) => (
        <div key={l.id} className="card p-6 space-y-3">
          <h2 className="font-display font-bold text-lg text-gray-900">
            {l.student.user.firstName} {l.student.user.lastName}
          </h2>
          {l.student.feeInvoices.length === 0 ? (
            <p className="text-xs text-gray-500">No fee invoices issued yet.</p>
          ) : (
            <div className="divide-y divide-gray-100 text-xs">
              {l.student.feeInvoices.map((inv) => (
                <div key={inv.id} className="py-2.5 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-900">{inv.description}</p>
                    <p className="text-gray-400">{inv.invoiceNo}{inv.receiptNo ? ` · Receipt: ${inv.receiptNo}` : ''}</p>
                  </div>
                  <span className="font-bold">
                    ₹{((inv.amountPaise - inv.discountPaise) / 100).toLocaleString('en-IN')} · {inv.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
