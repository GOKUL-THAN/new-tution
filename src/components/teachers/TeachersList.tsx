'use client';

import { T } from '@/components/site/SiteText';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface PublicTeacher {
  id: string;
  qualification: string | null;
  specializations: string[];
  experience: string | null;
  subjects: string[];
  user: {
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
    bio: string | null;
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isPublicTeacher(value: unknown): value is PublicTeacher {
  if (!isRecord(value)) return false;
  const teacher = value;
  const user = teacher.user;
  if (
    typeof teacher.id !== 'string' ||
    (teacher.qualification !== null && typeof teacher.qualification !== 'string') ||
    (teacher.experience !== null && typeof teacher.experience !== 'string') ||
    !Array.isArray(teacher.specializations) ||
    !teacher.specializations.every((item) => typeof item === 'string') ||
    !Array.isArray(teacher.subjects) ||
    !teacher.subjects.every((item) => typeof item === 'string') ||
    !isRecord(user)
  ) {
    return false;
  }

  return (
    typeof user.firstName === 'string' &&
    typeof user.lastName === 'string' &&
    (user.avatarUrl === null || typeof user.avatarUrl === 'string') &&
    (user.bio === null || typeof user.bio === 'string')
  );
}

export default function TeachersList() {
  const [teachers, setTeachers] = useState<PublicTeacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadTeachers() {
      try {
        const response = await fetch('/api/teachers', { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Teacher profiles are unavailable right now. Please try again later.');
        }

        const data: unknown = await response.json();
        if (!Array.isArray(data) || !data.every(isPublicTeacher)) {
          throw new Error('The teacher directory returned an invalid response.');
        }

        setTeachers(data);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Unable to load teacher profiles. Please try again later.',
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadTeachers();
    return () => controller.abort();
  }, []);

  if (loading) {
    return <p className="text-center text-slate-500" role="status"><T>Loading teacher profiles…</T></p>;
  }

  if (error) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
        <p className="text-slate-700" role="alert"><T>{error}</T></p>
        <Link href="/contact" className="mt-4 inline-flex font-semibold text-brand-700 hover:underline">
          <T>Contact the academy</T>
        </Link>
      </div>
    );
  }

  if (teachers.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
        <h2 className="text-xl font-display font-bold text-slate-900 mb-2">
          <T>No public teacher profiles yet</T>
        </h2>
        <p className="text-slate-600 mb-5">
          <T>Only verified teachers who opt in are shown here. Contact us to ask about available classes.</T>
        </p>
        <Link href="/contact" className="btn-primary"><T>Ask About Classes</T></Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {teachers.map((teacher) => {
        const fullName = `${teacher.user.firstName} ${teacher.user.lastName}`.trim();
        const initials = `${teacher.user.firstName.charAt(0)}${teacher.user.lastName.charAt(0)}`;
        const subjects = Array.from(new Set([...teacher.subjects, ...teacher.specializations]));

        return (
          <article key={teacher.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4 mb-5">
              {teacher.user.avatarUrl ? (
                // Public profile avatars may be hosted outside the configured image domains.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={teacher.user.avatarUrl}
                  alt=""
                  className="h-14 w-14 rounded-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-700"
                >
                  <T>{initials}</T>
                </div>
              )}
              <div>
                <h2 className="font-display font-bold text-slate-900"><T>{fullName}</T></h2>
                {teacher.qualification && (
                  <p className="text-sm text-slate-500"><T>{teacher.qualification}</T></p>
                )}
              </div>
            </div>
            {teacher.user.bio && <p className="text-sm leading-relaxed text-slate-600 mb-4"><T>{teacher.user.bio}</T></p>}
            {teacher.experience && (
              <p className="text-sm text-slate-600 mb-4"><T>Experience:</T>{' '}<T>{teacher.experience}</T></p>
            )}
            {subjects.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <span key={subject} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    <T>{subject}</T>
                  </span>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
