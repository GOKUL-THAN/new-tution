const http = require('http');

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const reqOptions = {
      method: options.method || 'GET',
      headers: options.headers || {},
    };

    const req = http.request(url, reqOptions, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        const cookies = res.headers['set-cookie'] || [];
        resolve({
          status: res.statusCode,
          headers: res.headers,
          cookies,
          body: data,
          json: () => {
            try {
              return JSON.parse(data);
            } catch {
              return null;
            }
          },
        });
      });
    });

    req.on('error', reject);
    if (options.body) {
      req.write(typeof options.body === 'string' ? options.body : JSON.stringify(options.body));
    }
    req.end();
  });
}

function extractCookie(cookieArray, name) {
  for (const c of cookieArray) {
    const match = c.match(new RegExp(`${name}=([^;]+)`));
    if (match) return match[1];
  }
  return null;
}

async function login(email, password) {
  const res = await request('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: { email, password },
  });
  if (res.status !== 200) throw new Error(`Login failed for ${email}: ${res.status}`);
  const token = extractCookie(res.cookies, 'auth_token');
  if (!token) throw new Error(`Missing cookie for ${email}`);
  return `auth_token=${token}`;
}

async function runSuite4() {
  const results = { passed: [], failed: [] };

  async function test(name, fn) {
    try {
      await fn();
      results.passed.push(name);
      console.log(`✅ PASS: ${name}`);
    } catch (err) {
      results.failed.push({ name, error: err.message });
      console.error(`❌ FAIL: ${name} -> ${err.message}`);
    }
  }

  console.log('\n--- SUITE 4: NEW MODULES, LMS, DIAGNOSTIC, RBAC & SECURITY ---\n');

  for (const path of ['/activities', '/languages', '/api/activities', '/api/tuitions', '/api/colleges']) {
    await test(`New Public Route [GET ${path}]`, async () => {
      const res = await request(path);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    });
  }

  const studentCookie = await login('student@demo.com', 'Demo@1234');
  const teacherCookie = await login('teacher@demo.com', 'Demo@1234');
  const parentCookie = await login('parent@demo.com', 'Demo@1234');
  const adminCookie = await login('admin@demo.com', 'Demo@1234');

  const studentRoutes = [
    '/student/courses',
    '/student/tests',
    '/student/practice',
    '/student/diagnostic',
    '/student/assignments',
    '/student/doubts',
    '/student/planner',
    '/student/attendance',
    '/student/certificates',
    '/student/fees',
    '/student/notifications',
    '/student/profile',
    '/student/results',
  ];

  for (const r of studentRoutes) {
    await test(`Student Page [GET ${r}]`, async () => {
      const res = await request(r, { headers: { Cookie: studentCookie } });
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    });
  }

  for (const r of ['/teacher/courses', '/teacher/doubts']) {
    await test(`Teacher Page [GET ${r}]`, async () => {
      const res = await request(r, { headers: { Cookie: teacherCookie } });
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    });
  }

  for (const r of ['/admin/tuitions', '/admin/tests', '/admin/cms']) {
    await test(`Admin Page [GET ${r}]`, async () => {
      const res = await request(r, { headers: { Cookie: adminCookie } });
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    });
  }

  // Practice Hub API + Answer Check
  await test('Practice Hub GET & Answer Check [GET/POST /api/student/practice]', async () => {
    const getRes = await request('/api/student/practice', { headers: { Cookie: studentCookie } });
    if (getRes.status !== 200) throw new Error(`GET failed: ${getRes.status}`);
    const q = getRes.json()?.questions?.[0];
    if (!q) throw new Error('Expected at least 1 published practice question');
    const checkRes = await request('/api/student/practice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: studentCookie },
      body: { questionId: q.id, selectedOptionIds: [q.options[0].id] },
    });
    if (checkRes.status !== 200) throw new Error(`POST check failed: ${checkRes.status}`);
    const checkJson = checkRes.json();
    if (typeof checkJson.isCorrect !== 'boolean') throw new Error('Missing isCorrect boolean');
  });

  // Diagnostic API
  await test('Diagnostic Assessment Lifecycle [GET/POST /api/student/diagnostic]', async () => {
    const qRes = await request('/api/student/diagnostic?mode=questions&subjects=physics,chemistry', {
      headers: { Cookie: studentCookie },
    });
    if (qRes.status !== 200) throw new Error(`GET diagnostic questions failed: ${qRes.status}`);
    const qs = qRes.json()?.questions || [];
    if (qs.length === 0) throw new Error('Expected diagnostic questions');
    const postRes = await request('/api/student/diagnostic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: studentCookie },
      body: {
        examCategory: 'JEE_MAIN',
        academicProfile: { board: 'CBSE', classGrade: 'Class 11' },
        subjects: ['physics', 'chemistry'],
        timeSpentSec: 120,
        answers: qs.slice(0, 3).map((q) => ({ questionId: q.id, selectedOptionId: q.options[0]?.id || null })),
      },
    });
    if (postRes.status !== 201) throw new Error(`POST diagnostic failed: ${postRes.status}`);
  });

  // Parent Portal API
  await test('Parent Linked Children API [GET /api/parent/children]', async () => {
    const res = await request('/api/parent/children', { headers: { Cookie: parentCookie } });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    const children = res.json()?.children || [];
    if (children.length === 0) throw new Error('Expected demo parent to have linked demo student');
  });

  // RBAC Negative Security Tests
  await test('Security RBAC: Student blocked from Admin API [GET /api/admin/users]', async () => {
    const res = await request('/api/admin/users', { headers: { Cookie: studentCookie } });
    if (res.status !== 403) throw new Error(`Expected 403, got ${res.status}`);
  });

  await test('Security RBAC: Parent blocked from Teacher API [GET /api/teacher/assignments]', async () => {
    const res = await request('/api/teacher/assignments', { headers: { Cookie: parentCookie } });
    if (res.status !== 403) throw new Error(`Expected 403, got ${res.status}`);
  });

  await test('Security RBAC: Teacher blocked from Admin Payments [GET /api/admin/payments]', async () => {
    const res = await request('/api/admin/payments', { headers: { Cookie: teacherCookie } });
    if (res.status !== 403) throw new Error(`Expected 403, got ${res.status}`);
  });

  await test('Global Search Page [GET /search]', async () => {
    const res = await request('/search?q=neet');
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
  });

  await test('Global Search API [GET /api/search?q=japanese&category=languages]', async () => {
    const res = await request('/api/search?q=japanese&category=languages');
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    const results = res.json()?.results || [];
    if (!results.some((r) => r.href === '/languages/japanese')) {
      throw new Error('Expected Japanese language result in search response');
    }
  });

  for (const lang of ['english', 'tamil', 'japanese', 'german', 'french']) {
    await test(`Language Pathway Page [GET /languages/${lang}]`, async () => {
      const res = await request(`/languages/${lang}`);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    });
  }

  await test('Non-Existent Language Page Returns 404 [GET /languages/klingon-404]', async () => {
    const res = await request('/languages/klingon-404');
    if (res.status !== 404) throw new Error(`Expected 404, got ${res.status}`);
  });

  console.log('\n=============================================');
  console.log(`SUITE 4 TESTS: ${results.passed.length + results.failed.length}`);
  console.log(`PASSED: ${results.passed.length}`);
  console.log(`FAILED: ${results.failed.length}`);
  console.log('=============================================\n');

  if (results.failed.length > 0) {
    console.log('FAILED DETAILS:');
    console.log(JSON.stringify(results.failed, null, 2));
    process.exit(1);
  }
}

runSuite4().catch((err) => {
  console.error('Fatal Suite 4 error:', err);
  process.exit(1);
});
