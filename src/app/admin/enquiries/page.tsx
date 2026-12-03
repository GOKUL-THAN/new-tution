'use client';

import { useEffect, useState } from 'react';
import { Phone, Mail, CheckCircle2, Plus } from 'lucide-react';
import { classifyEnquiry, ENQUIRY_CLASSIFICATIONS, type EnquiryClassification } from '@/lib/enquiry-classification';

interface EnquiryItem {
  id: string;
  referenceNo: string;
  name: string;
  email: string | null;
  phone: string | null;
  interest: string | null;
  classification: EnquiryClassification | null;
  source: string | null;
  message: string | null;
  status: string;
  notes: string | null;
  createdAt: string;
  handler: { firstName: string; lastName: string } | null;
  followUps: { id: string; stage: string; note: string; createdAt: string; author: { firstName: string } }[];
}

interface ApplicationItem {
  id: string;
  applicationNo: string;
  studentName: string;
  email: string;
  phone: string;
  programme: string;
  learningMode: string;
  documentsVerified: boolean;
  status: string;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [batches, setBatches] = useState<{ id: string; name: string; code: string }[]>([]);
  const [selectedBatch, setSelectedBatch] = useState<Record<string, string>>({});
  const [noteMap, setNoteMap] = useState<Record<string, string>>({});
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [classificationError, setClassificationError] = useState('');

  const load = async () => {
    const res = await fetch('/api/admin/admissions');
    if (res.ok) {
      const data = await res.json();
      setEnquiries(data.enquiries || []);
      setApplications(data.applications || []);
      setBatches(data.batches || []);
      setIsSuperAdmin(data.userRole === 'SUPER_ADMIN');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    load();
  };

  const updateClassification = async (id: string, classification: EnquiryClassification) => {
    setClassificationError('');
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ classification }),
      });
      if (!response.ok) {
        const data = await response.json();
        setClassificationError(data.error || 'Could not update enquiry classification.');
        return;
      }
      await load();
    } catch {
      setClassificationError('Could not update enquiry classification. Check your connection and try again.');
    }
  };

  const addFollowUp = async (enq: EnquiryItem) => {
    const note = noteMap[enq.id]?.trim();
    if (!note) return;
    await fetch('/api/admin/admissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'ADD_FOLLOWUP',
        enquiryId: enq.id,
        stage: enq.status === 'NEW' ? 'FOLLOW_UP' : enq.status,
        note,
      }),
    });
    setNoteMap((prev) => ({ ...prev, [enq.id]: '' }));
    load();
  };

  const convertToApplication = async (enq: EnquiryItem) => {
    await fetch('/api/admin/admissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'CREATE_APPLICATION',
        enquiryId: enq.id,
        studentName: enq.name,
        email: enq.email || `${enq.referenceNo}@pending.local`,
        phone: enq.phone || '0000000000',
        programme: enq.interest || 'General Tuition',
      }),
    });
    load();
  };

  const updateAppStatus = async (applicationId: string, status: string, documentsVerified?: boolean) => {
    await fetch('/api/admin/admissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'UPDATE_APPLICATION', applicationId, status, documentsVerified }),
    });
    load();
  };

  const approveAndEnrol = async (applicationId: string) => {
    await fetch('/api/admin/admissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'APPROVE_AND_ENROL',
        applicationId,
        batchId: selectedBatch[applicationId] || undefined,
      }),
    });
    load();
  };

  return (
    <div className="max-w-6xl space-y-8">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Enquiry CRM &amp; Admission Pipeline</h1>
        <p className="text-sm text-gray-500 mt-1">Manage leads, counselling follow-ups, document verification, and admission approvals.</p>
      </div>

      <div className="space-y-4">
        <h2 className="font-display font-bold text-lg text-gray-900">Enquiries ({enquiries.length})</h2>
        {classificationError && <p role="alert" className="text-sm text-red-600">{classificationError}</p>}
        {enquiries.map((enq) => (
          <div key={enq.id} className="card p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold text-gray-900">{enq.name} <span className="text-xs font-mono text-gray-400">#{enq.referenceNo.slice(-6)}</span></p>
                <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                  {enq.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {enq.phone}</span>}
                  {enq.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {enq.email}</span>}
                  <span>Interest: {enq.interest || 'General'}</span>
                  <span>Source: {enq.source || 'WEBSITE'}</span>
                  {isSuperAdmin ? (
                    <label className="flex items-center gap-1">
                      Category:
                      <select
                        aria-label={`Classify enquiry from ${enq.name}`}
                        value={enq.classification || classifyEnquiry(enq)}
                        onChange={(event) => {
                          const selected = ENQUIRY_CLASSIFICATIONS.find(({ value }) => value === event.target.value);
                          if (selected) updateClassification(enq.id, selected.value);
                        }}
                        className="rounded border border-gray-200 px-1.5 py-0.5 text-xs"
                      >
                        {ENQUIRY_CLASSIFICATIONS.map(({ value, label }) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </select>
                    </label>
                  ) : (
                    <span>Category: {ENQUIRY_CLASSIFICATIONS.find(({ value }) => value === (enq.classification || classifyEnquiry(enq)))?.label}</span>
                  )}
                </div>
                {enq.message && <p className="text-xs text-gray-600 mt-2">{enq.message}</p>}
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={enq.status}
                  onChange={(e) => updateStatus(enq.id, e.target.value)}
                  className="rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs font-semibold"
                >
                  {['NEW', 'CONTACTED', 'COUNSELLING', 'FOLLOW_UP', 'ENROLLED', 'CLOSED'].map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
                <button type="button" onClick={() => convertToApplication(enq)} className="btn-secondary py-1.5 px-3 text-xs">
                  <Plus className="w-3.5 h-3.5" /> Start Admission
                </button>
              </div>
            </div>

            {enq.followUps.length > 0 && (
              <div className="space-y-1 pl-3 border-l-2 border-brand-200 text-xs text-gray-600">
                {enq.followUps.map((f) => (
                  <p key={f.id}><strong>{f.author.firstName} ({f.stage}):</strong> {f.note}</p>
                ))}
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <input
                value={noteMap[enq.id] || ''}
                onChange={(e) => setNoteMap((prev) => ({ ...prev, [enq.id]: e.target.value }))}
                placeholder="Log follow-up note..."
                className="input-field py-1.5 text-xs flex-1"
              />
              <button type="button" onClick={() => addFollowUp(enq)} className="btn-primary py-1.5 px-4 text-xs">Log Follow-up</button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="font-display font-bold text-lg text-gray-900">Admission Applications ({applications.length})</h2>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 uppercase">
                <th className="text-left px-4 py-3">Applicant</th>
                <th className="text-left px-4 py-3">Programme</th>
                <th className="text-left px-4 py-3">Docs</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Provision &amp; Batch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {applications.map((app) => (
                <tr key={app.id}>
                  <td className="px-4 py-3">
                    <p className="font-bold text-gray-900">{app.studentName}</p>
                    <p className="text-gray-400">{app.email} · {app.phone}</p>
                  </td>
                  <td className="px-4 py-3">{app.programme} ({app.learningMode})</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => updateAppStatus(app.id, app.status, !app.documentsVerified)}
                      className={`px-2.5 py-1 rounded-full font-semibold inline-flex items-center gap-1 ${
                        app.documentsVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" /> {app.documentsVerified ? 'Verified' : 'Verify Docs'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={app.status}
                      onChange={(e) => updateAppStatus(app.id, e.target.value)}
                      className="rounded-lg border border-gray-200 px-2 py-1 text-xs"
                    >
                      {['APPLIED', 'COUNSELLING', 'DOCS_VERIFIED', 'APPROVED', 'ENROLLED', 'REJECTED'].map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    {app.status === 'ENROLLED' ? (
                      <span className="text-emerald-700 font-semibold">Enrolled</span>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <select
                          value={selectedBatch[app.id] || ''}
                          onChange={(e) => setSelectedBatch((prev) => ({ ...prev, [app.id]: e.target.value }))}
                          className="rounded-lg border border-gray-200 px-2 py-1 text-xs max-w-[130px]"
                        >
                          <option value="">No batch</option>
                          {batches.map((b) => (
                            <option key={b.id} value={b.id}>{b.name}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => approveAndEnrol(app.id)}
                          className="btn-primary py-1 px-2.5 text-[11px]"
                        >
                          Approve &amp; Enrol
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
