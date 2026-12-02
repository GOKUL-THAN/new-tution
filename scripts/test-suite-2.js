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
            } catch (e) {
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

async function runDynamicTests() {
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

  console.log('\n--- TESTING DYNAMIC ROUTES & CRITICAL WORKFLOWS ---\n');

  // 1. Board and class tuition pages
  for (const path of [
    '/school-tuition',
    '/boards',
    '/boards/cbse',
    '/boards/icse',
    '/boards/tn-state-board',
    '/boards/tn-matriculation',
    '/boards/ib',
    '/boards/igcse',
    '/boards/cbse/class-10',
    '/classes',
    '/classes/class-6',
    '/classes/class-10',
    '/classes/class-12',
  ]) {
    await test(`Education Page [GET ${path}]`, async () => {
      const res = await request(path);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
      if (res.body.includes('Internal Server Error')) throw new Error('Server error rendering education page');
    });
  }

  // 2. Dynamic Subject Pages
  const subjects = ['mathematics', 'physics', 'chemistry', 'biology', 'english'];
  for (const s of subjects) {
    await test(`Dynamic Subject Page [GET /subjects/${s}]`, async () => {
      const res = await request(`/subjects/${s}`);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
      if (res.body.includes('Internal Server Error')) throw new Error('Server error rendering subject page');
    });
  }

  // 3. Dynamic Course Pages
  const courses = [
    'jee-main-physics-complete',
    'neet-biology-cell-genetics',
  ];
  for (const c of courses) {
    await test(`Dynamic Course Page [GET /courses/${c}]`, async () => {
      const res = await request(`/courses/${c}`);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
      if (res.body.includes('Internal Server Error')) throw new Error('Server error rendering course page');
    });
  }

  for (const course of ['class-10-mathematics-full', 'free-chemistry-basics-9-10']) {
    await test(`Published Course Page [GET /courses/${course}]`, async () => {
      const res = await request(`/courses/${course}`);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
      if (res.body.includes('Internal Server Error')) throw new Error('Server error rendering course page');
    });
  }

  for (const course of ['tn-class-12-physics', 'non-existent-course-slug-check']) {
    await test(`Non-Existent Course Page [GET /courses/${course}]`, async () => {
      const res = await request(`/courses/${course}`);
      if (res.status !== 404) throw new Error(`Expected 404, got ${res.status}`);
    });
  }

  // 5. Dynamic Entrance Exam Pages
  const exams = ['jee-main', 'jee-advanced', 'neet-ug', 'bitsat', 'viteee', 'cuet-ug', 'nda'];
  for (const e of exams) {
    await test(`Dynamic Exam Page [GET /entrance-exams/${e}]`, async () => {
      const res = await request(`/entrance-exams/${e}`);
      if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
      if (res.body.includes('Internal Server Error')) throw new Error('Server error rendering exam page');
    });
  }

  // 6. Admission-Managed Student Onboarding & Auth Lifecycle
  const testEmail = `newstudent_${Date.now()}@test.com`;
  let adminCookie = '';
  await test('Admin Login for Student Provisioning', async () => {
    const res = await request('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { email: 'admin@demo.com', password: 'Demo@1234' },
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}: ${res.body}`);
    const token = extractCookie(res.cookies, 'auth_token');
    if (!token) throw new Error('Admin login did not return auth_token');
    adminCookie = `auth_token=${token}`;
  });

  await test('Public Student Registration Works & Rejects Privileged Role [POST /api/auth/register]', async () => {
    const privRes = await request('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: {
        firstName: 'Bad',
        lastName: 'Actor',
        email: `bad_${Date.now()}@test.com`,
        password: 'Password@123',
        role: 'SUPER_ADMIN',
      },
    });
    if (privRes.status !== 400) throw new Error(`Expected 400 for privileged role registration, got ${privRes.status}`);

    const regEmail = `selfreg_${Date.now()}@test.com`;
    const res = await request('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: {
        firstName: 'Self',
        lastName: 'Student',
        email: regEmail,
        password: 'Password@123',
        role: 'STUDENT',
        phone: '9876543211',
      },
    });
    if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}: ${res.body}`);
    if (!extractCookie(res.cookies, 'auth_token')) throw new Error('Student registration should issue auth_token');
  });

  let setupToken = '';
  await test('Admin Creates Pending Student [POST /api/admin/users]', async () => {
    const res = await request('/api/admin/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: adminCookie,
      },
      body: {
        firstName: 'Aarav',
        lastName: 'Sharma',
        email: testEmail,
        phone: '9876543211',
      },
    });
    if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}: ${res.body}`);
    const json = res.json();
    if (json.student?.status !== 'PENDING_VERIFICATION') {
      throw new Error(`Expected pending student status, got ${json.student?.status}`);
    }
    if (!json.setupUrl) throw new Error('Student setup URL was not returned');
    if (json.passwordHash || json.resetToken) throw new Error('Sensitive account data was returned');
    setupToken = new URL(json.setupUrl).searchParams.get('token') || '';
    if (!setupToken) throw new Error('Setup link is missing its token');
  });

  await test('Student Completes One-Time Setup [POST /api/auth/reset-password]', async () => {
    const res = await request('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { token: setupToken, password: 'Password@123' },
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}: ${res.body}`);
  });

  await test('Student Setup Link Cannot Be Reused', async () => {
    const res = await request('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { token: setupToken, password: 'AnotherPassword@123' },
    });
    if (res.status !== 400) throw new Error(`Expected 400 for a reused token, got ${res.status}`);
  });

  let studentCookie = '';
  await test('New Student Login [POST /api/auth/login]', async () => {
    const res = await request('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { email: testEmail, password: 'Password@123' },
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}: ${res.body}`);
    const token = extractCookie(res.cookies, 'auth_token');
    if (!token) throw new Error('Student login did not return auth_token');
    studentCookie = `auth_token=${token}`;
  });

  await test('New Student Access [GET /student/dashboard]', async () => {
    const res = await request('/student/dashboard', {
      headers: { Cookie: studentCookie },
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
  });

  // Verify /api/auth/me returns the registered user
  await test('New Student Auth Me [GET /api/auth/me]', async () => {
    const res = await request('/api/auth/me', {
      headers: { Cookie: studentCookie },
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    const json = res.json();
    if (json.user?.email !== testEmail) {
      throw new Error(`Expected email ${testEmail}, got ${json.user?.email}`);
    }
  });

  // Logout
  await test('User Logout [POST /api/auth/logout]', async () => {
    const res = await request('/api/auth/logout', {
      method: 'POST',
      headers: { Cookie: studentCookie },
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    const hasClearedCookie = res.cookies.some(c => c.includes('auth_token=') && (c.includes('Max-Age=0') || c.includes('Expires=')));
    if (!hasClearedCookie) {
      throw new Error('auth_token should be cleared with Max-Age=0 on logout');
    }
  });

  // 7. Security: Unauthenticated access to protected route redirects to /login
  await test('Security: Protected route without cookie redirects to /login', async () => {
    const res = await request('/student/dashboard');
    if (res.status !== 307 && res.status !== 308 && res.status !== 302) {
      throw new Error(`Expected redirect status (307/308/302), got ${res.status}`);
    }
    const location = res.headers['location'];
    if (!location || !location.includes('/login')) {
      throw new Error(`Expected redirect to /login, got: ${location}`);
    }
  });

  console.log('\n=============================================');
  console.log(`DYNAMIC & LIFECYCLE TESTS: ${results.passed.length + results.failed.length}`);
  console.log(`PASSED: ${results.passed.length}`);
  console.log(`FAILED: ${results.failed.length}`);
  console.log('=============================================\n');

  if (results.failed.length > 0) {
    console.log('FAILED DETAILS:');
    console.log(JSON.stringify(results.failed, null, 2));
    process.exit(1);
  } else {
    console.log('🎉 ALL DYNAMIC TESTS PASSED!');
    process.exit(0);
  }
}

runDynamicTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
