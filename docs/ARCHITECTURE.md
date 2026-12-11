# System Architecture — Global Minds Academy

## 1. Layered Architecture

```text
+----------------------------------------------------------------------+
|                         PRESENTATION LAYER                           |
|  Public Website  |  Student LMS  |  Teacher  |  Parent  |  Admin     |
|  (/, /admissions, |  (/student/*) | (/teacher | (/parent | (/admin/*) |
|   /languages...)  |               |  /*)      |  /*)     |            |
|   /languages...) |               |           |          |            |
+----------------------------------------------------------------------+
                                   |
                                   v
+----------------------------------------------------------------------+
|                      APPLICATION & SECURITY LAYER                    |
|  Edge Middleware (src/middleware.ts - JWT verification via jose)     |
|  Auth & Sessions (src/lib/auth.ts - bcryptjs, JWT + Session table)   |
|  RBAC Matrix (src/lib/rbac.ts - 9 roles, fine-grained permissions)   |
|  Rate Limiter (src/lib/rateLimit.ts) | Validation (zod)              |
|  Services: Notifications | Razorpay Payments | AI Study Guidance     |
+----------------------------------------------------------------------+
                                   |
                                   v
+----------------------------------------------------------------------+
|                             DATA LAYER                               |
|  Prisma ORM -> PostgreSQL (Neon Serverless / PostgreSQL 14+)         |
|  Users, Sessions, RBAC, Boards/Classes/Subjects/Chapters/Topics,     |
|  Courses/Modules/Lessons, QuestionBank/Tests/Attempts,               |
|  TuitionProgrammes/Branches/Classrooms/Batches/Timetables,           |
|  Enquiries/FollowUps/Admissions, FeeInvoices/Orders/Refunds,         |
|  Activities, Institutions, DiagnosticReports, CMS & AuditLogs        |
+----------------------------------------------------------------------+
```

## 2. Role-Based Access Control (RBAC)

- **STUDENT**: Courses, Lesson Player, CBT Tests, Practice Hub, Error Notebook, Diagnostic Assessment, Assignments, Doubts, Study Planner, Attendance, Certificates, Fees, Profile (DPDP export).
- **PARENT**: Strictly scoped to verified `ParentStudent` links — view child progress, attendance, assignments, test results, fees, notifications, and message faculty.
- **TEACHER / MENTOR**: Assigned courses & lesson builder, live sessions, student roster, assignment creation & grading, attendance marking, question bank authoring, test creation, doubt resolution.
- **ADMISSION_COUNSELLOR**: Enquiries, follow-up logs, admission applications.
- **CONTENT_EDITOR**: Courses (draft/review), subjects, question bank, exams, activities, institutions, testimonials, CMS.
- **FINANCE_ADMIN**: Orders, fee invoices, scholarships/discounts, refund review & approvals, financial reporting.
- **ACADEMIC_ADMIN**: Users, courses, subjects, tuitions/batches/timetables, question bank, tests, exams, admissions, activities, colleges, notifications.
- **SUPER_ADMIN**: Full platform access including role changes, audit logs, system health, and `SiteConfig` management.

## 3. Security Controls

- **Edge + Server Authorization**: `src/middleware.ts` enforces JWT presence & signature on `/student/*`, `/teacher/*`, `/parent/*`, `/admin/*`; every server layout and API handler enforces `getCurrentUser()` + `requirePermission()` against active DB user status.
- **Server-Side Grading & Payments**: CBT exam scores (`POST /api/attempts/[attemptId]/submit`) and payment confirmations (`POST /api/payments/verify` + webhook) are always computed and verified server-side.
- **Rate Limiting & Audit Logging**: Auth, enquiry, and AI endpoints enforce sliding-window rate limits (`src/lib/rateLimit.ts`), and privileged mutations write immutable `AuditLog` entries.
- **Serverless-Safe Uploads**: `src/lib/testimonialImages.ts` stores uploaded images in `UploadedAsset` served via `/api/assets/[id]` on serverless platforms like Vercel.
