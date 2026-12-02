# Global Minds Academy — Master Route Inventory

Generated from verified `npx next build` route table (148 build routes) and automated E2E verification on `2026-12-02`.

## A. Public Website Routes

| Route ID | Route Name | URL | Module | Permissions | Data / API Dependencies | Status | Testing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| PUB-HOME | Homepage | `/` | Public | Public | Prisma (`Course`, `ExamCatalogue`, `Testimonial`, `CmsContent`) | Implemented | PASS (Suite 1) |
| PUB-ABOUT | About Us | `/about` | Public | Public | Static + CMS | Implemented | PASS (Suite 1) |
| PUB-ADMIT | Admissions | `/admissions` | Public | Public | `POST /api/enquiries` | Implemented | PASS (Suite 1) |
| PUB-ANSKEYS | Answer Keys | `/answer-keys` | Public | Public | Static / Exam Catalogue | Implemented | PASS (Suite 1) |
| PUB-BATCHES | Batches & Programmes | `/batches` | Public | Public | `GET /api/tuitions` | Implemented | PASS (Suite 1) |
| PUB-BOARDS | Boards Index | `/boards` | Curriculum | Public | Prisma / Board config | Implemented | PASS (Suite 1) |
| PUB-BOARD-DET | Board Detail | `/boards/[boardSlug]` | Curriculum | Public | SSG (`generateStaticParams`) | Implemented | PASS (Suite 2) |
| PUB-BOARD-CLS | Board + Class | `/boards/[boardSlug]/[classSlug]` | Curriculum | Public | SSG (`generateStaticParams`) | Implemented | PASS (Suite 2) |
| PUB-CLASSES | Classes Index | `/classes` | Curriculum | Public | Static | Implemented | PASS (Suite 1) |
| PUB-CLASS-DET | Class Detail | `/classes/[classSlug]` | Curriculum | Public | SSG (`generateStaticParams`) | Implemented | PASS (Suite 2) |
| PUB-SUBJECTS | Subjects Index | `/subjects` | Curriculum | Public | `GET /api/subjects` | Implemented | PASS (Suite 1) |
| PUB-SUBJ-DET | Subject Detail | `/subjects/[subjectSlug]` | Curriculum | Public | Static map + `notFound()` on invalid slug | Implemented | PASS (Suite 2 + 404 check) |
| PUB-TUITION | School Tuition | `/school-tuition` | Tuition | Public | `GET /api/tuitions` | Implemented | PASS (Suite 2) |
| PUB-ONLINE | Online Learning | `/online-learning` | Tuition | Public | Static / Programme info | Implemented | PASS (Suite 1) |
| PUB-OFFLINE | Offline Classes | `/offline-classes` | Tuition | Public | Branch & batch info | Implemented | PASS (Suite 1) |
| PUB-ACTIVITIES | Curricular Activities | `/activities` | Activities | Public | Prisma `Activity`, `/api/activities` | Implemented | PASS (Suite 4) |
| PUB-LANG | Language Learning Hub | `/languages` | Languages | Public | `LanguageHubClient` (`English`, `Tamil`, `Japanese`, `German`, `French`) | Implemented | PASS (Suite 4) |
| PUB-LANG-DET | Individual Language Pathway | `/languages/[langSlug]` | Languages | Public | `src/data/languages.ts`, `LanguageDetailClient`, `notFound()` | Implemented | PASS (Suite 4 + 404 check) |
| PUB-SEARCH | Website-Wide Search | `/search` | Discovery | Public | `GET /api/search`, `GlobalSearchClient` | Implemented | PASS (Suite 4) |
| PUB-COURSES | Course Catalogue | `/courses` | Courses | Public | `Course` + `CourseCatalogClient` (search, filters, sort, pagination) | Implemented | PASS (Suite 1) |
| PUB-COURSE-DET | Course Detail | `/courses/[slug]` | Courses | Public | Prisma `Course`, `Module`, `Lesson`, `EnrolButton`, `notFound()` | Implemented | PASS (Suite 2 + 404 check) |
| PUB-EXAMS | Entrance Exams Index | `/entrance-exams` | Exams | Public | `GET /api/exams` | Implemented | PASS (Suite 1) |
| PUB-EXAM-DET | Entrance Exam Detail | `/entrance-exams/[examSlug]` | Exams | Public | `ExamCatalogue`, `notFound()` on missing slug | Implemented | PASS (Suite 2 + 404 check) |
| PUB-JEE | JEE Preparation Hub | `/jee` | Exams | Public | Exam tracks | Implemented | PASS (Suite 1) |
| PUB-JEE-MAIN | JEE Main | `/jee-main` | Exams | Public | Exam tracks | Implemented | PASS (Suite 1) |
| PUB-JEE-ADV | JEE Advanced | `/jee-advanced` | Exams | Public | Exam tracks | Implemented | PASS (Suite 1) |
| PUB-NEET | NEET UG Hub | `/neet` | Exams | Public | Exam tracks | Implemented | PASS (Suite 1) |
| PUB-NEET-PG | NEET PG Hub | `/neet-pg` | Exams | Public | Exam tracks | Implemented | PASS (Suite 1) |
| PUB-OLYMPIADS | Olympiads Hub | `/olympiads` | Exams | Public | IMO/NSO/IEO tracks | Implemented | PASS (Suite 1) |
| PUB-PRACTICE | Public Practice Hub | `/practice` | Practice | Public | Links to `/student/practice` | Implemented | PASS (Suite 1) |
| PUB-DIAG | Public Diagnostic Test | `/diagnostic-test` | Diagnostic | Public | Links to `/student/diagnostic` | Implemented | PASS (Suite 1) |
| PUB-PLANNER | Public Study Planner | `/study-planner` | Planner | Public | Links to `/student/planner` | Implemented | PASS (Suite 1) |
| PUB-COLLEGE | College Guide | `/college-guide` | Guidance | Public | Prisma `Institution`, `/api/colleges` | Implemented | PASS (Suite 1) |
| PUB-CAREER | Career Paths | `/career-paths` | Guidance | Public | `CareerAssessmentClient` quiz | Implemented | PASS (Suite 1) |
| PUB-RESULTS | Results Showcase | `/results` | Public | Public | Student results & achievements | Implemented | PASS (Suite 1) |
| PUB-TEACHERS | Faculty Directory | `/teachers` | Public | Public | Prisma `TeacherProfile`, `/api/teachers` | Implemented | Built (`next build`) |
| PUB-CONTACT | Contact Us | `/contact` | Public | Public | `EnquiryForm` (`POST /api/enquiries`) | Implemented | PASS (Suite 1) |

## B. Legal & System SEO Routes

| Route ID | Route Name | URL | Status | Testing |
| :--- | :--- | :--- | :--- | :--- |
| LEG-PRIVACY | Privacy Policy | `/privacy` | Implemented | PASS (Suite 1) |
| LEG-TERMS | Terms of Service | `/terms` | Implemented | PASS (Suite 1) |
| LEG-REFUND | Refund Policy | `/refund-policy` | Implemented | PASS (Suite 1) |
| LEG-COOKIE | Cookie Policy | `/cookie-policy` | Implemented | PASS (Suite 1) |
| LEG-LICENSE | Content Licensing | `/content-licensing` | Implemented | PASS (Suite 1) |
| LEG-ACCESS | Accessibility Statement | `/accessibility` | Implemented | PASS (Suite 1) |
| SYS-SITEMAP | XML Sitemap | `/sitemap.xml` | Implemented (131 URLs verified) | PASS (HTTP 200) |
| SYS-ROBOTS | Robots Directive | `/robots.txt` | Implemented | PASS (HTTP 200) |

## C. Auth Routes

| Route ID | Route Name | URL | Permissions | API Dependencies | Testing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| AUTH-LOGIN | Login | `/login` | Public | `POST /api/auth/login` | PASS (Suite 1, 2, 3) |
| AUTH-REG | Public Registration | `/register` | Public | `POST /api/auth/register` (allows `STUDENT` / `PARENT` only) | PASS (Suite 2) |
| AUTH-FORGOT | Forgot Password | `/forgot-password` | Public | `POST /api/auth/forgot-password` | PASS (Suite 1, 3) |
| AUTH-RESET | Reset / Account Setup | `/reset-password` | Public | `POST /api/auth/reset-password` | PASS (Suite 2) |
| AUTH-VERIFY | Email Verification | `/verify-email` | Public | `GET /api/auth/verify-email` | Built (`next build`) |

## D. Student Portal (`/student/*`) — Middleware & Server RBAC Protected (`STUDENT`)

| Route ID | URL | Purpose | Key APIs | Testing |
| :--- | :--- | :--- | :--- | :--- |
| STU-DASH | `/student/dashboard` | Overview stats, courses, tests, notifications | Server DB queries | PASS (Suite 1, 2) |
| STU-COURSES | `/student/courses` | Enrolled courses & catalog jump | `/api/student/enrol` | PASS (Suite 4) |
| STU-PLAYER | `/student/courses/[slug]` | Structured Module/Lesson player & completion tracking | `/api/student/progress` | Built (`next build`) |
| STU-TESTS | `/student/tests` | Mock tests directory | `/api/tests` | PASS (Suite 4) |
| STU-TEST-INFO | `/student/tests/[id]` | Test instructions & start action | `/api/tests/[id]` | PASS (Suite 3) |
| STU-CBT | `/student/tests/[id]/take` | Timed CBT exam interface (palette, mark for review, auto-save) | `/api/tests/[id]/attempt`, `/api/attempts/[attemptId]`, `/api/attempts/[attemptId]/submit` | PASS (Suite 3 E2E) |
| STU-RESULTS | `/student/results` | Attempt history | Server DB queries | PASS (Suite 4) |
| STU-RESULT-DET | `/student/results/[attemptId]` | Score breakdown, accuracy, solutions | `/api/attempts/[attemptId]` | PASS (Suite 3) |
| STU-PRACTICE | `/student/practice` | Topic-wise Practice Hub + Error Notebook + Bookmarks | `/api/student/practice`, `/api/student/bookmarks` | PASS (Suite 4) |
| STU-DIAG | `/student/diagnostic` | Interactive diagnostic assessment + weakness report | `/api/student/diagnostic` | PASS (Suite 4) |
| STU-ASSIGN | `/student/assignments` | Assignment submission & grading feedback | `/api/student/assignments` | PASS (Suite 4) |
| STU-DOUBTS | `/student/doubts` | Doubt tickets + AI Study Guidance Assistant | `/api/student/doubts`, `/api/ai/assistant` | PASS (Suite 4) |
| STU-PLANNER | `/student/planner` | Weekly study planner & Pomodoro focus timer | `/api/student/study-plans` | PASS (Suite 4) |
| STU-ATTEND | `/student/attendance` | Attendance history | Server DB queries | PASS (Suite 4) |
| STU-CERTS | `/student/certificates` | Printable completion certificates | Server DB queries | PASS (Suite 4) |
| STU-FEES | `/student/fees` | Fee invoices, payment history & refund requests | `/api/student/refunds`, `/api/payments/verify` | PASS (Suite 4) |
| STU-NOTIFS | `/student/notifications` | In-app notifications & read state | `/api/notifications` | PASS (Suite 4) |
| STU-PROFILE | `/student/profile` | Profile settings & DPDP JSON data export | `/api/student/profile` | PASS (Suite 4) |

## E. Teacher Portal (`/teacher/*`) — Protected (`TEACHER` / `MENTOR` / Admin)

| Route ID | URL | Key APIs | Testing |
| :--- | :--- | :--- | :--- |
| TCH-DASH | `/teacher/dashboard` | Server DB summary | PASS (Suite 1) |
| TCH-COURSES | `/teacher/courses` | `/api/teacher/courses` (module/lesson builder) | PASS (Suite 4) |
| TCH-CLASSES | `/teacher/classes` | `/api/teacher/live-sessions` | PASS (Suite 1) |
| TCH-STUDENTS | `/teacher/students` | Batch/enrolment student roster | PASS (Suite 1) |
| TCH-ASSIGN | `/teacher/assignments` | `/api/teacher/assignments` (create & grade) | PASS (Suite 1, 3) |
| TCH-ATTEND | `/teacher/attendance` | `/api/teacher/attendance` | PASS (Suite 1) |
| TCH-QBANK | `/teacher/question-bank` | `/api/question-bank` | PASS (Suite 1, 3) |
| TCH-TESTS | `/teacher/tests` | `/api/tests` | PASS (Suite 1) |
| TCH-DOUBTS | `/teacher/doubts` | `/api/teacher/doubts` | PASS (Suite 4) |
| TCH-PROFILE | `/teacher/profile` | `/api/teacher/profile` | PASS (Suite 1) |

## F. Parent Portal (`/parent/*`) — Protected (`PARENT`, strictly scoped via `ParentStudent`)

| Route ID | URL | Key APIs | Testing |
| :--- | :--- | :--- | :--- |
| PAR-DASH | `/parent/dashboard` | `src/lib/parentData.ts` | PASS (Suite 1) |
| PAR-CHILDREN | `/parent/children` | `/api/parent/children` | PASS (Suite 1, 4) |
| PAR-PROGRESS | `/parent/progress` | Child course progress | PASS (Suite 1) |
| PAR-ASSIGN | `/parent/assignments` | Child assignments | PASS (Suite 1) |
| PAR-RESULTS | `/parent/test-results` | Child CBT test scores | PASS (Suite 1) |
| PAR-ATTEND | `/parent/attendance` | Child attendance logs | PASS (Suite 1) |
| PAR-FEES | `/parent/fees` | Child invoices & payments | PASS (Suite 1) |
| PAR-NOTIFS | `/parent/notifications` | `/api/notifications`, `/api/parent/messages` | PASS (Suite 1) |
| PAR-SETTINGS | `/parent/settings` | Parent preferences | PASS (Suite 1) |

## G. Admin Portal (`/admin/*`) — Protected by RBAC Matrix (`src/lib/rbac.ts`)

| Route ID | URL | Key APIs | Testing |
| :--- | :--- | :--- | :--- |
| ADM-DASH | `/admin` | `/api/admin/stats` | PASS (Suite 1, 3) |
| ADM-USERS | `/admin/users` | `/api/admin/users`, `/api/admin/users/[id]` | PASS (Suite 1, 2) |
| ADM-COURSES | `/admin/courses` | `/api/admin/courses`, `/api/admin/courses/[id]` | PASS (Suite 1, 3) |
| ADM-SUBJECTS | `/admin/subjects` | `/api/admin/subjects` | PASS (Suite 1) |
| ADM-TUITIONS | `/admin/tuitions` | `/api/admin/tuitions` | PASS (Suite 4) |
| ADM-QBANK | `/admin/question-bank` | `/api/question-bank`, `/api/admin/question-bank/[id]` | PASS (Suite 1) |
| ADM-TESTS | `/admin/tests` | `/api/admin/tests` | PASS (Suite 1, 4) |
| ADM-EXAMS | `/admin/exams` | `/api/admin/exams` | PASS (Suite 1) |
| ADM-ENQ | `/admin/enquiries` | `/api/admin/enquiries`, `/api/admin/enquiries/[id]`, `/api/admin/admissions` | PASS (Suite 1) |
| ADM-PAY | `/admin/payments` | `/api/admin/payments` | PASS (Suite 1) |
| ADM-CMS | `/admin/cms` | `/api/admin/cms` | PASS (Suite 4) |
| ADM-TESTIM | `/admin/testimonials` | `/api/admin/testimonials`, `/api/admin/testimonials/[id]`, `/api/admin/testimonials/upload`, `/api/assets/[id]` | Built (`next build`) |
| ADM-NOTIFS | `/admin/notifications` | `/api/notifications` | PASS (Suite 1) |
| ADM-SETTINGS | `/admin/settings` | Site & system configuration | PASS (Suite 1) |
| ADM-AUDIT | `/admin/audit-logs` | Immutable audit trail | PASS (Suite 1) |
| ADM-HEALTH | `/admin/health` | `/api/health`, `/api/ready` | PASS (Suite 1) |
