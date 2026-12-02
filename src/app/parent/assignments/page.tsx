import { getCurrentUser } from '@/lib/auth';
import { getParentLinkedChildren } from '@/lib/parentData';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Assignments — Parent Portal' };

export default async function ParentAssignmentsPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const links = await getParentLinkedChildren(user.id);

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Child Assignment Submissions</h1>
        <p className="text-sm text-gray-500 mt-1">Track submitted homework, marks, and teacher feedback.</p>
      </div>

      {links.map((l) => (
        <div key={l.id} className="card p-6 space-y-3">
          <h2 className="font-display font-bold text-lg text-gray-900">
            {l.student.user.firstName} {l.student.user.lastName}
          </h2>
          {l.student.user.assignments.length === 0 ? (
            <p className="text-xs text-gray-500">No assignment submissions recorded yet.</p>
          ) : (
            <div className="divide-y divide-gray-100 text-xs">
              {l.student.user.assignments.map((sub) => (
                <div key={sub.id} className="py-2.5 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-900">{sub.assignment.title}</p>
                    {sub.feedback && <p className="text-gray-500">Feedback: {sub.feedback}</p>}
                  </div>
                  <span className="font-bold text-brand-700">
                    {sub.marks !== null ? `${sub.marks}/${sub.assignment.totalMarks ?? 100}` : sub.status}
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
