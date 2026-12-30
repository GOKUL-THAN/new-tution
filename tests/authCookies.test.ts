import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cookieNameForRole,
  pickTokenFromGetter,
  resolvePortalFromContext,
} from '../src/lib/authCookies';

test('assigns distinct cookie names per portal role', () => {
  assert.equal(cookieNameForRole('STUDENT'), 'auth_token_student');
  assert.equal(cookieNameForRole('TEACHER'), 'auth_token_teacher');
  assert.equal(cookieNameForRole('MENTOR'), 'auth_token_teacher');
  assert.equal(cookieNameForRole('PARENT'), 'auth_token_parent');
  assert.equal(cookieNameForRole('SUPER_ADMIN'), 'auth_token_admin');
  assert.equal(cookieNameForRole('ACADEMIC_ADMIN'), 'auth_token_admin');
});

test('keeps 3 simultaneous logins isolated across student, teacher, and parent tabs', () => {
  const jar: Record<string, string | undefined> = {
    auth_token_student: 'tok-student',
    auth_token_teacher: 'tok-teacher',
    auth_token_parent: 'tok-parent',
  };
  const get = (name: string) => jar[name];

  const studentPortal = resolvePortalFromContext({ pathname: '/student/dashboard' });
  const teacherPortal = resolvePortalFromContext({ pathname: '/teacher/dashboard' });
  const parentPortal = resolvePortalFromContext({ pathname: '/parent/dashboard' });

  assert.equal(pickTokenFromGetter(get, studentPortal).token, 'tok-student');
  assert.equal(pickTokenFromGetter(get, teacherPortal).token, 'tok-teacher');
  assert.equal(pickTokenFromGetter(get, parentPortal).token, 'tok-parent');

  // Shared API route (e.g. /api/auth/me) resolves via Referer of the calling tab.
  const sharedFromTeacher = resolvePortalFromContext({
    pathname: '/api/auth/me',
    referer: 'https://example.com/teacher/diary',
  });
  const sharedFromParent = resolvePortalFromContext({
    pathname: '/api/auth/me',
    referer: 'https://example.com/parent/diary',
  });

  assert.equal(pickTokenFromGetter(get, sharedFromTeacher).token, 'tok-teacher');
  assert.equal(pickTokenFromGetter(get, sharedFromParent).token, 'tok-parent');
});
