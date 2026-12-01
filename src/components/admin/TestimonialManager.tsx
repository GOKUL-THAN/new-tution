'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { Check, Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import {
  testimonialAdminRecordSchema,
  type TestimonialAdminRecord,
} from '@/lib/testimonials';
import { TESTIMONIAL_CATEGORIES } from '@/data/testimonials';

type TestimonialStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

interface FormState {
  studentName: string;
  studentImageUrl: string | null;
  curriculum: string;
  className: string;
  location: string;
  content: string;
  rating: number;
  achievement: string;
  aspiration: string;
  categories: string[];
  hasConsent: boolean;
  isVerified: boolean;
  isPublished: boolean;
  status: TestimonialStatus;
}

const emptyForm: FormState = {
  studentName: '',
  studentImageUrl: null,
  curriculum: 'CBSE',
  className: '',
  location: '',
  content: '',
  rating: 5,
  achievement: '',
  aspiration: '',
  categories: [],
  hasConsent: false,
  isVerified: false,
  isPublished: false,
  status: 'PENDING',
};

function toFormState(record: TestimonialAdminRecord): FormState {
  return {
    studentName: record.studentName,
    studentImageUrl: record.studentImageUrl,
    curriculum: record.curriculum,
    className: record.className ?? '',
    location: record.location ?? '',
    content: record.content,
    rating: record.rating,
    achievement: record.achievement ?? '',
    aspiration: record.aspiration ?? '',
    categories: record.categories,
    hasConsent: record.hasConsent,
    isVerified: record.isVerified,
    isPublished: record.isPublished,
    status: record.status,
  };
}

export default function TestimonialManager() {
  const [records, setRecords] = useState<TestimonialAdminRecord[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const loadRecords = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/testimonials', { headers: { Accept: 'application/json' } });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof payload === 'object' && payload !== null && 'error' in payload &&
          typeof payload.error === 'string'
            ? payload.error
            : 'Unable to load testimonials.';
        throw new Error(message);
      }

      const parsed = testimonialAdminRecordSchema.array().safeParse(payload);
      if (!parsed.success) throw new Error('The server returned testimonial data in an unexpected format.');
      setRecords(parsed.data);
      setError('');
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load testimonials.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRecords();
  }, [loadRecords]);

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function editRecord(record: TestimonialAdminRecord) {
    setEditingId(record.id);
    setForm(toFormState(record));
    setNotice('');
    setError('');
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function saveRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');

    const body = {
      ...form,
      className: form.className.trim() || null,
      location: form.location.trim() || null,
      achievement: form.achievement.trim() || null,
      aspiration: form.aspiration.trim() || null,
    };

    try {
      const response = await fetch(
        editingId ? `/api/admin/testimonials/${editingId}` : '/api/admin/testimonials',
        {
          method: editingId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body),
        },
      );
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof payload === 'object' && payload !== null && 'error' in payload &&
          typeof payload.error === 'string'
            ? payload.error
            : 'Unable to save testimonial.';
        throw new Error(message);
      }

      setNotice(editingId ? 'Testimonial updated.' : 'Testimonial created as pending review.');
      resetForm();
      await loadRecords();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save testimonial.');
    } finally {
      setSaving(false);
    }
  }

  async function updateRecord(id: string, changes: Record<string, unknown>) {
    setError('');
    setNotice('');
    try {
      const response = await fetch(`/api/admin/testimonials/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(changes),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof payload === 'object' && payload !== null && 'error' in payload &&
          typeof payload.error === 'string'
            ? payload.error
            : 'Unable to update testimonial.';
        throw new Error(message);
      }

      setNotice('Moderation changes saved.');
      await loadRecords();
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Unable to update testimonial.');
    }
  }

  async function deleteRecord(record: TestimonialAdminRecord) {
    if (!window.confirm(`Delete the testimonial from ${record.studentName}?`)) return;
    setError('');
    setNotice('');
    try {
      const response = await fetch(`/api/admin/testimonials/${record.id}`, { method: 'DELETE' });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof payload === 'object' && payload !== null && 'error' in payload &&
          typeof payload.error === 'string'
            ? payload.error
            : 'Unable to delete testimonial.';
        throw new Error(message);
      }

      if (editingId === record.id) resetForm();
      setNotice('Testimonial deleted.');
      await loadRecords();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete testimonial.');
    }
  }

  async function uploadImage(file: File | undefined) {
    if (!file) return;
    setError('');
    setNotice('');
    const payload = new FormData();
    payload.append('file', file);

    try {
      const response = await fetch('/api/admin/testimonials/upload', { method: 'POST', body: payload });
      const result: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof result === 'object' && result !== null && 'error' in result &&
          typeof result.error === 'string'
            ? result.error
            : 'Unable to upload image.';
        throw new Error(message);
      }
      if (
        typeof result !== 'object' ||
        result === null ||
        !('imageUrl' in result) ||
        typeof result.imageUrl !== 'string'
      ) {
        throw new Error('The server did not return an image path.');
      }
      updateField('studentImageUrl', result.imageUrl);
      setNotice('Profile image uploaded. Save the testimonial to attach it.');
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Unable to upload image.');
    }
  }

  return (
    <div className="max-w-6xl space-y-8">
      <header>
        <h1 className="text-2xl font-display font-bold text-gray-900">Student Testimonials</h1>
        <p className="mt-1 text-gray-500">
          Review consent, verify submissions, and publish approved student stories.
        </p>
      </header>

      {(notice || error) && (
        <p
          className={`rounded-xl border px-4 py-3 text-sm ${
            error ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
          role="status"
        >
          {error || notice}
        </p>
      )}

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {editingId ? 'Edit testimonial' : 'Add testimonial'}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              New submissions remain unpublished until reviewed and verified.
            </p>
          </div>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-sm font-semibold text-gray-600 hover:text-gray-900">
              Cancel edit
            </button>
          )}
        </div>

        <form onSubmit={saveRecord} className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium text-gray-700">
            Student name
            <input
              required
              minLength={2}
              maxLength={120}
              value={form.studentName}
              onChange={(event) => updateField('studentName', event.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 px-3 font-normal"
            />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Curriculum
            <select
              value={form.curriculum}
              onChange={(event) => updateField('curriculum', event.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 font-normal"
            >
              {['CBSE', 'ICSE', 'IB', 'IGCSE', 'Other'].map((curriculum) => (
                <option key={curriculum} value={curriculum}>{curriculum}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-gray-700">
            Class
            <input
              maxLength={40}
              value={form.className}
              onChange={(event) => updateField('className', event.target.value)}
              placeholder="e.g. Class 10"
              className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 px-3 font-normal"
            />
          </label>
          <label className="text-sm font-medium text-gray-700">
            City / location
            <input
              maxLength={120}
              value={form.location}
              onChange={(event) => updateField('location', event.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 px-3 font-normal"
            />
          </label>
          <label className="text-sm font-medium text-gray-700 md:col-span-2">
            Testimonial
            <textarea
              required
              minLength={20}
              maxLength={1200}
              rows={4}
              value={form.content}
              onChange={(event) => updateField('content', event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2 font-normal"
            />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Rating (1–5)
            <select
              value={form.rating}
              onChange={(event) => updateField('rating', Number(event.target.value))}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 font-normal"
            >
              {[5, 4, 3, 2, 1].map((rating) => (
                <option key={rating} value={rating}>{rating} stars</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-gray-700">
            Achievement
            <input
              maxLength={160}
              value={form.achievement}
              onChange={(event) => updateField('achievement', event.target.value)}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 px-3 font-normal"
            />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Entrance exam aspiration
            <input
              maxLength={120}
              value={form.aspiration}
              onChange={(event) => updateField('aspiration', event.target.value)}
              placeholder="Optional"
              className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 px-3 font-normal"
            />
          </label>
          <label className="text-sm font-medium text-gray-700">
            Moderation status
            <select
              value={form.status}
              onChange={(event) => {
                const status = event.target.value;
                if (status === 'PENDING' || status === 'APPROVED' || status === 'REJECTED') {
                  updateField('status', status);
                }
              }}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 font-normal"
            >
              {['PENDING', 'APPROVED', 'REJECTED'].map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>

          <fieldset className="md:col-span-2">
            <legend className="text-sm font-semibold text-gray-700">Categories</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {TESTIMONIAL_CATEGORIES.map((category) => {
                const checked = form.categories.includes(category);
                return (
                  <label
                    key={category}
                    className={`cursor-pointer rounded-full border px-3 py-2 text-sm ${
                      checked ? 'border-cyan-700 bg-cyan-50 text-cyan-900' : 'border-gray-300 text-gray-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        updateField(
                          'categories',
                          checked
                            ? form.categories.filter((item) => item !== category)
                            : [...form.categories, category],
                        )
                      }
                      className="sr-only"
                    />
                    {category}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center gap-3 md:col-span-2">
            <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-gray-300 px-3 text-sm font-medium text-gray-700">
              <Upload className="h-4 w-4" aria-hidden="true" />
              Upload profile image
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(event) => {
                  void uploadImage(event.target.files?.[0]);
                  event.target.value = '';
                }}
                className="sr-only"
              />
            </label>
            {form.studentImageUrl && (
              <span className="inline-flex items-center gap-2 text-sm text-gray-600">
                <Image src={form.studentImageUrl} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
                Image selected
                <button
                  type="button"
                  aria-label="Remove selected profile image"
                  onClick={() => updateField('studentImageUrl', null)}
                  className="rounded p-1 text-gray-500 hover:bg-gray-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </span>
            )}
          </div>

          <div className="grid gap-3 md:col-span-2 sm:grid-cols-3">
            <label className="flex items-start gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={form.hasConsent}
                onChange={(event) => updateField('hasConsent', event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300"
              />
              Student / guardian consent confirmed
            </label>
            <label className="flex items-start gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={form.isVerified}
                onChange={(event) => updateField('isVerified', event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300"
              />
              Identity / source verified
            </label>
            <label className="flex items-start gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(event) => updateField('isPublished', event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300"
              />
              Publish on homepage
            </label>
          </div>

          <div className="flex flex-wrap gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-700 px-5 font-semibold text-white transition hover:bg-brand-800 disabled:opacity-60"
            >
              {editingId ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
              {saving ? 'Saving…' : editingId ? 'Save changes' : 'Add testimonial'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="min-h-11 rounded-xl border border-gray-300 px-5 font-semibold text-gray-700">
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Submissions</h2>
          <span className="text-sm text-gray-500">{records.length} total</span>
        </div>
        {loading ? (
          <p className="px-5 py-8 text-center text-sm text-gray-500">Loading testimonials…</p>
        ) : error && records.length === 0 ? (
          <div className="px-5 py-8 text-center">
            <p className="text-sm text-red-700">Unable to load testimonial submissions.</p>
            <button
              type="button"
              onClick={() => void loadRecords()}
              className="mt-3 min-h-10 rounded-lg border border-gray-300 px-4 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Retry
            </button>
          </div>
        ) : records.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-gray-500">No testimonial submissions yet.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {records.map((record) => (
              <li key={record.id} className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{record.studentName}</h3>
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">{record.status}</span>
                    {record.isPublished && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">Published</span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {[record.curriculum, record.className, record.location].filter(Boolean).join(' · ')}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-700">{record.content}</p>
                  <p className="mt-2 text-xs text-gray-500">
                    Consent {record.hasConsent ? 'confirmed' : 'missing'} · Source {record.isVerified ? 'verified' : 'unverified'}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => editRecord(record)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-300 px-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void updateRecord(record.id, { status: 'APPROVED' })}
                    disabled={record.status === 'APPROVED'}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-emerald-200 px-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50 disabled:opacity-40"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => void updateRecord(record.id, { status: 'REJECTED' })}
                    disabled={record.status === 'REJECTED'}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-amber-200 px-3 text-sm font-semibold text-amber-800 hover:bg-amber-50 disabled:opacity-40"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteRecord(record)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-red-200 px-3 text-sm font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
