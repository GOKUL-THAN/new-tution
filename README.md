# Global Minds Academy

Global Minds Academy is a full-stack education platform for Indian students, built with Next.js App Router, TypeScript, Prisma, PostgreSQL, Tailwind CSS, and JWT cookie authentication.

The repository includes public information pages, course and exam discovery, role-based student/teacher/parent/admin areas, enquiry and testimonial management, assessments, a Prisma/PostgreSQL data model, PWA support, and operational documentation.

> This is an active development project. Some integration-heavy features depend on external services or additional implementation. See [Feature status](docs/FEATURE_STATUS.md) and [Known limitations](#known-limitations).

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 14, React 18 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 |
| Database | PostgreSQL |
| ORM | Prisma 5 |
| Authentication | bcryptjs, jsonwebtoken, HTTP-only cookies |
| Validation/forms | Zod, react-hook-form |
| UI/data | Lucide React, Recharts |
| Process management | PM2 configuration |

## Features

### Public site

- Home, about, contact, admissions, FAQ, and legal pages
- Board, class, subject, curriculum, course, and entrance-exam pages
- JEE, JEE Main, JEE Advanced, NEET, and general entrance-exam resources
- Free resources, study planning, practice, answer keys, and previous papers
- Blog, teacher profiles, scholarships, college guide, and offline-learning pages
- Enquiry forms, testimonials, sitemap, robots, PWA manifest, and offline fallback

### Role-based applications

- **Student:** dashboard, courses, lessons, assignments, tests, results, progress, planner, bookmarks, doubts, notifications, and profile
- **Teacher:** dashboard, classes, students, courses, assignments, attendance, tests, results, profile, and communication areas
- **Parent:** dashboard, children, progress, attendance, assignments, test results, fees, messages, notifications, and settings
- **Admin:** dashboard, users, courses, batches, enrolments, curriculum, assessments, enquiries, payments, notifications, audit logs, settings, and health

### Platform foundations

- HTTP-only JWT sessions and server-side route guards
- bcrypt password hashing
- Prisma schema covering users, roles, courses, curriculum, tests, attempts, payments, notifications, enquiries, and more
- Database-backed API routes and admin operations
- Security headers and middleware-based access control
- PWA metadata and service-worker assets

## Prerequisites

- Node.js 18 or 20
- npm 9 or 10
- PostgreSQL 14 or 15
- Git

Verify the toolchain:

```powershell
node --version
npm --version
psql --version
git --version
```

## Local setup

### 1. Install dependencies

```powershell
npm install
```

If npm reports legacy peer-dependency conflicts:

```powershell
npm install --legacy-peer-deps
```

### 2. Configure the environment

Create `.env.local` from the committed template:

```powershell
Copy-Item .env.example .env.local
```

Set at least these variables:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/global_minds_academy?schema=public"
DIRECT_URL="postgresql://user:password@localhost:5432/global_minds_academy?schema=public"
JWT_SECRET="replace-with-a-random-secret-at-least-32-characters-long"
JWT_EXPIRY="7d"
BCRYPT_ROUNDS="12"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Global Minds Academy"
```

The app currently uses `NEXT_PUBLIC_APP_URL` for canonical URLs and `JWT_SECRET` for authentication. `DIRECT_URL` is configured for Prisma schema operations.

Optional SMTP, Razorpay, AI, S3, and monitoring values are documented in `.env.example` and [Environment variables](docs/ENVIRONMENT_VARIABLES.md). Keep `.env.local` out of version control.

Generate a JWT secret on Windows:

```powershell
-join ((65..90)+(97..122)+(48..57) | Get-Random -Count 48 | % {[char]$_})
```

### 3. Create and configure PostgreSQL

Example database and application user:

```sql
CREATE USER gma_user WITH PASSWORD 'replace-with-a-strong-password';
CREATE DATABASE global_minds_academy OWNER gma_user;
GRANT ALL PRIVILEGES ON DATABASE global_minds_academy TO gma_user;
```

Update `DATABASE_URL` and `DIRECT_URL` in `.env.local` with the same credentials.

### 4. Apply the Prisma schema

For local development, use schema push:

```powershell
npm run db:push
npm run db:generate
```

The repository currently has no `prisma/migrations` directory. Use `prisma db push` for development until versioned migrations are created and committed. Do not use `prisma migrate deploy` until migrations exist.

### 5. Seed development data

```powershell
npm run db:seed
```

The seed script creates demo boards, classes, subjects, courses, exam records, enrolments, questions, tests, enquiries, and demo accounts. It is intended for development and testing, not production.

| Role | Email | Password |
|---|---|---|
| Student | `student@demo.com` | `Demo@1234` |
| Teacher | `teacher@demo.com` | `Demo@1234` |
| Parent | `parent@demo.com` | `Demo@1234` |
| Super Admin | `admin@demo.com` | `Demo@1234` |

Remove or change demo accounts before production use.

### 6. Start the application

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional Prisma Studio:

```powershell
npm run db:studio
```

Prisma Studio is available at [http://localhost:5555](http://localhost:5555).

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the built application |
| `npm run lint` | Run Next.js ESLint checks |
| `npm test` | Run the repository test runner |
| `npm run db:generate` | Generate the Prisma client |
| `npm run db:push` | Push `prisma/schema.prisma` to PostgreSQL |
| `npm run db:migrate` | Create a development Prisma migration |
| `npm run db:seed` | Seed demo development data |
| `npm run db:studio` | Open Prisma Studio |

Additional direct checks:

```powershell
npx tsc --noEmit
npm run build
```

## Project structure

```text
prisma/
  schema.prisma       # PostgreSQL data model
  seed.ts             # Development demo data
src/
  app/                # App Router pages and API routes
  components/         # Shared and role-specific UI
  context/            # Authentication React context
  data/               # Static education/blog/testimonial content
  hooks/              # Reusable React hooks
  lib/                # Auth, Prisma, validation, and content helpers
public/               # Logos, PWA assets, and offline page
docs/                 # Architecture and operating documentation
scripts/              # Test and maintenance scripts
```

## Authentication and administration

The public registration flow creates application users. To create the first privileged administrator:

1. Register or identify the intended account.
2. Open it in Prisma Studio or update it with `psql`.
3. Set `role` to `SUPER_ADMIN` and `status` to `ACTIVE`.
4. Set `emailVerified` to `true` if applicable.
5. Sign in at `/login`, then open `/admin`.

Example SQL:

```sql
UPDATE "User"
SET role = 'SUPER_ADMIN',
    status = 'ACTIVE',
    "emailVerified" = true
WHERE email = 'admin@yourdomain.com';
```

Authentication is backed by an HTTP-only `auth_token` cookie. Keep `JWT_SECRET` private and rotate it only with the understanding that existing sessions will become invalid.

## Production build

```powershell
npm ci
npm run db:generate
npx tsc --noEmit
npm run build
npm run start
```

For PM2:

```powershell
pm2 start ecosystem.config.js
pm2 status
pm2 logs global-minds
```

The ecosystem file starts one instance of `npm run start` on port 3000. Review `ecosystem.config.js` and update absolute paths for the target server.

## Health endpoint

```text
GET /api/health
```

The endpoint reports application and database health. Point uptime monitoring or a load balancer to it after deployment.

## Testing

The repository includes a Node-based test runner and standalone test suites under `scripts/`. Run:

```powershell
npm test
npx tsc --noEmit
npm run lint
npm run build
```

See [Test plan](docs/TEST_PLAN.md) for coverage and manual verification guidance.

## Deployment

Before deployment:

- Use a dedicated PostgreSQL database and least-privileged database user.
- Configure `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, and `NEXT_PUBLIC_APP_URL`.
- Use HTTPS and set the public URL to the production domain.
- Remove demo users and demo records.
- Back up the database before schema changes.
- Configure durable file storage if testimonial or other uploads will be used.
- Review CSP, cookie, rate-limit, and permission policies.

For deployment details, see [Deployment guide](docs/DEPLOYMENT.md).

> The deployment documentation must be checked against the target platform. It describes PostgreSQL, Prisma, PM2/Vercel/Railway/Render options, but the repository does not itself contain a completed CI/CD pipeline or infrastructure provisioning.

## Known limitations

- Email delivery is not implemented end-to-end for verification and password-reset workflows.
- Payment collection and webhook verification require provider integration.
- Durable cloud file storage is not configured; server-local uploads require persistent writable storage.
- Live-meeting, SMS, WhatsApp, push, and AI provider integrations require credentials and implementation.
- There is currently no committed Prisma migration history.
- CI/CD, monitoring, rate limiting, backups, and infrastructure automation need environment-specific setup.
- Run the feature matrix rather than assuming every UI route is production-complete:
  [Feature status](docs/FEATURE_STATUS.md).

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Database design](docs/DATABASE_DESIGN.md)
- [Route inventory](docs/ROUTE_INVENTORY.md)
- [Environment variables](docs/ENVIRONMENT_VARIABLES.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Security](docs/SECURITY.md)
- [Feature status](docs/FEATURE_STATUS.md)
- [Test plan](docs/TEST_PLAN.md)
- [Content licensing](docs/CONTENT_LICENSING.md)

## License

Proprietary. All rights reserved.
