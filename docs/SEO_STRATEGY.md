# SEO, Local SEO, AEO & GEO Strategy — Global Minds Academy

Perumbakkam, Chennai. This document records what was audited, what was built, what the owner must still do, and how to measure progress. **No ranking, AI recommendation or enquiry volume is guaranteed.** Search results depend on competition, the age of the domain, reviews and many factors outside the website.

## 1. Audit findings (before this work)

| Area | Finding |
|---|---|
| Metadata | Generic root title and keywords; no Twitter card; no OG image; `contact` and `boards/[board]/[class]` had no metadata |
| Schema | Home page only had a minimal `EducationalOrganization`; no FAQ, Course, Article, Breadcrumb, WebSite |
| Crawl control | `robots.txt` blocked only `/api/` and `/admin/`; no AI-crawler rules; login pages were in the sitemap |
| Content | No subject pages, no local pages, no blog; one generic page per board |
| Analytics | No GA4, no Search Console verification, CSP blocked Google scripts |
| Conversion tracking | Enquiries had no record of where they came from |
| Trust | `/results` honestly publishes no results; faculty and testimonials look like placeholders |
| Domain | Live only on `new-tution.vercel.app`; no custom domain; `NEXT_PUBLIC_APP_URL` points at it |

## 2. What was built

**Technical SEO**
- `src/lib/seo.ts`: one source for canonical URLs, titles, descriptions, Open Graph, Twitter cards, robots meta and all JSON-LD.
- Site-wide `EducationalOrganization + LocalBusiness` and `WebSite` schema in the root layout. It contains address, phone, hours, areas served and map link only. **It deliberately has no rating, review count, geo-coordinates or founder/teacher data**, because none of those are verified.
- BreadcrumbList schema emitted from `PageHero` and `DetailHero` (every inner page).
- `robots.txt`: private areas (`/admin`, `/api`, `/student`, `/teacher`, `/parent`, `/login`, `/register`) disallowed; AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot) explicitly allowed for public pages. Remove a name in `src/app/robots.ts` to opt out.
- `sitemap.xml`: now includes subject, local and blog pages; login removed.
- `/llms.txt`: plain-text summary of verified facts and key pages. **Treat as an optional aid.** It is not a ranking factor and no AI product guarantees reading it. It is cheap and harmless, so it is kept.
- GA4 (`NEXT_PUBLIC_GA_ID`) and Search Console (`NEXT_PUBLIC_GSC_VERIFICATION`) are wired through environment variables; the CSP now permits Google Analytics.
- `noindex` on login and register.

**Landing pages (each substantive and unique)**
- `/tuition/mathematics|physics|chemistry|biology|computer-science`: class-level topic breakdowns, method, boards, exam links, FAQs, Course schema.
- Existing board, JEE, JEE Main/Advanced, NEET, Olympiad and School Tuition pages: new titles/descriptions with Perumbakkam/Chennai intent, FAQ blocks with FAQPage schema; board pages also get Course schema.
- IB, IGCSE, CBSE: served by the existing `/boards/[slug]` pages (now with FAQs and schema) rather than duplicates.
- Class 6–12: existing `/classes` and `/boards/[slug]?class=N` flow. BITSAT, CUET: covered by the DB-driven `/entrance-exams/[slug]` pages if those exams exist in the exam catalogue; add them in Admin → Exam Catalogue if missing (a thin page for them was deliberately not created).

**Local SEO**
- `/areas-we-serve` hub covering all ten areas.
- Dedicated pages only for **Perumbakkam, Sholinganallur and Medavakkam**. The other seven areas appear on the hub only, to avoid thin or doorway pages.
- No distances or travel times are stated (traffic varies and none were supplied). The owner should confirm directions and add them if wanted.

**AEO/GEO**
- Each blog article opens with a short, quotable answer, then structured sections and FAQs; FAQ, Article and Breadcrumb schema.
- Exam articles link to the official source (NTA) and say that rules change.

**Blog (10 articles, author = Global Minds Academy Academic Team)**: CBSE vs IB vs IGCSE; Class 10 board prep; JEE Main strategy; NEET strategy; improving Maths marks; Physics for NEET/JEE; choosing a tuition centre in Chennai; Class 9–10 foundation; important NCERT chapters for NEET; IGCSE Mathematics. Articles are general guidance and make no result claims. **Please have a subject teacher review them before wider promotion.**

**Measurement**
- Enquiries now record `WEBSITE|<channel>|<landing path>` (channels: organic-google, organic-bing, ai-chatgpt, ai-perplexity, ai-gemini, ai-claude, direct, referral, utm-*). No personal data is stored in attribution.
- Admin → **SEO & Visibility**: setup checklist, enquiries by channel, organic landing pages, metadata health, and a **monthly report download** (Markdown).

## 3. Keyword strategy (tiered by admissions value)

**Real search volumes and difficulty were not available**: no Google Keyword Planner or paid tool was accessible. The tiers below are based on intent and the competitor review. Once Search Console has 4–8 weeks of data, re-rank using actual impressions.

| Tier | Intent | Target phrases | Page |
|---|---|---|---|
| 1 — ready to enquire | "near me", board + level | tuition centre in Perumbakkam; CBSE/IB/IGCSE tuition Chennai; NEET/JEE coaching near Sholinganallur / OMR / Medavakkam | `/tuition-centre/*`, `/boards/*`, `/neet`, `/jee*` |
| 2 — subject + level | subject + class + city | Maths/Physics/Chemistry/Biology tuition Chennai; Class 11/12 Physics tuition Perumbakkam | `/tuition/*` |
| 3 — research | parent questions | CBSE vs IB vs IGCSE; how to choose a tuition centre; NEET strategy | `/blog/*` |
| 4 — exam info | informational | JEE Main syllabus/pattern, NEET important chapters | blog, `/entrance-exams/*` |

## 4. Competitor findings (web search, not paid tools)

- **Vedantu, PW Vidyapeeth, Aakash, BYJU'S Tuition Centre** run area/centre pages (e.g. Sholinganallur, Medavakkam) and are strong on national brand terms; BYJU'S lists Perumbakkam as a nearby area.
- **Sulekha, UrbanPro** dominate "tutor near me" results with locality × subject × board pages.
- **Small local tutors (e.g. in Perumbakkam)** have thin, rarely updated pages.
- **Opportunity**: genuine locality pages, deep subject-by-board content, IB/IGCSE coverage locally and an educational blog. National brands will out-rank the site on broad terms; target the specific local and board-plus-subject phrases first.

## 5. Owner actions (cannot be done in code)

1. **Custom domain**: buy one, add it in Vercel, set `NEXT_PUBLIC_APP_URL` to it. Redirect the vercel.app URL to it. Do this before heavy promotion.
2. **Google Search Console**: add the property, put the verification token in `NEXT_PUBLIC_GSC_VERIFICATION`, submit `/sitemap.xml`.
3. **GA4**: create a property, set `NEXT_PUBLIC_GA_ID`, mark enquiry submissions as a key event.
4. **Google Business Profile** (largest local-SEO lever): claim/verify the Perumbakkam listing; use the exact address and phone shown on the site; category "Tutoring service" / "Coaching center"; add hours, services, and **real** photos of the centre; ask real students/parents for reviews and reply to all. Keep name, address and phone identical on the site, profile and directories (Justdial, Sulekha, UrbanPro).
5. **Replace placeholders with verified content**:
   - Faculty on `/teachers` look like seeded data. Publish only real names, qualifications and experience (with consent), then Person schema can be added.
   - Testimonials are demo-flagged; publish real ones with consent.
   - `/results` publishes nothing: add only results you can document.
   - The published "500+ students / 95% pass rate / 4.9 rating, 120+ reviews" claims are unverifiable from the code. Make sure you can substantiate them; they are intentionally **not** in schema markup. Adding `aggregateRating` markup without genuine, visible reviews risks a Google penalty.
6. **Real photos/videos** of classes, with permission, and captions with alt text.
7. Have teachers review the blog drafts and confirm fees, timings and batch availability on the new pages.
8. Optionally supply geo-coordinates for the centre (Google Maps share link) to add to schema.

## 6. 90-day content plan

| Weeks | Publish | Improve |
|---|---|---|
| 1–2 | Launch; submit sitemap; claim Business Profile | Fix issues from first Search Console crawl |
| 3–4 | "How to prepare for Class 12 board exams"; "Best way to study Biology for NEET" | Add real photos and faculty profiles |
| 5–6 | "JEE Main vs JEE Advanced differences"; "Class 11 Physics: where students lose marks" | Collect and publish consented reviews |
| 7–8 | "IB Diploma subject choices for Indian students"; "Class 10 Science revision plan" | Refresh titles on pages with high impressions and low CTR |
| 9–10 | "BITSAT vs JEE Main"; "CUET preparation basics" (and add the exams to the catalogue) | Add FAQs from real parent questions |
| 11–12 | "Tamil Nadu State Board vs CBSE for Class 11–12"; "Olympiad preparation for Classes 6–9" | Review the first 90 days in Search Console; re-tier keywords |

Rule: no article without a subject-teacher review; no statistic without a named official source.

## 7. Monthly report process

1. Admin → SEO & Visibility → choose month → **Download monthly report**.
2. Fill the Search Console, GA4 and Business Profile sections from those tools.
3. Run the AI check: ask ChatGPT, Gemini, Perplexity and Claude the same 10 parent questions and record whether the academy appears and is cited.
4. Pick next month's two articles, one refresh and one technical fix.

## 8. Known limitations

- No keyword volumes or difficulty scores (no paid tool access).
- Search Console / GA4 **data** is not pulled into the dashboard (needs a service-account setup); the dashboard links the concept and the report has blanks to fill.
- Rankings, AI citations and Business Profile actions cannot be verified or guaranteed from code.
- Performance work was limited to avoiding extra scripts: GA4 loads `afterInteractive`, new pages are static, no new images were added.
