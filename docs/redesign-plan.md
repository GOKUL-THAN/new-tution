# Global Minds Academy – Website Redesign Plan

## Project Analysis Summary

**Framework**: Next.js 14 (App Router) with TypeScript
**Components**: 
- `src/components/home/` - 21 home page sections
- `src/components/layout/Navbar.tsx` - Main navigation
- `src/components/forms/EnquiryForm.tsx` - enquiry form
- `src/app/page.tsx` - Home page entry point

**Data Layer**:
- Prisma ORM with PostgreSQL
- Models: User, TeacherProfile, StudentProfile, Board, Class, Subject, Course, Enquiry, Testimonial, TuitionProgramme, Batch, etc.
- CMS: CmsContent section-based content

**Existing Routes**:
- `/`, `/school-tuition`, `/boards/cbse`, `/boards/ib`, `/boards/igcse`, `/jee-main`, `/jee-advanced`, `/neet`, `/languages`, `/languages/japanese`, `/languages/german`, `/languages/french`, `/about`, `/admissions`, `/contact`, `/results`, `/teachers`, `/study-planner`, `/college-guide`, `/career-paths`, `/entrance-exams`

**Design System (from prompt)**:
- Primary Navy: #102A56
- Royal Blue: #2563EB
- Light Blue: #F3F7FF
- White: #FFFFFF
- Dark Text: #172033
- Secondary Text: #64748B
- Accent Orange: #FF9F43
- Border: #E2E8F0
- Headings: Poppins, Body: Inter

## Implementation Phases

### Phase 1: Navigation Redesign
- Update Navbar component with sticky header
- Implement responsive mobile menu
- Add smooth dropdown animations
- Preserve all existing links and add new navigation items

### Phase 2: Hero Section Redesign
- Split-screen layout (left: copy + highlights, right: real classroom photo)
- Floating information cards (Personalised Learning, Small Batch Teaching, Experienced Faculty)
- Subtle animations, scroll reveal
- Badge: "GLOBAL MINDS ACADEMY | PERUMBAKKAM, CHENNAI"
- Buttons: "Book a Free Demo" (primary), "Explore Programmes" (secondary)

### Phase 3: Statistics Section
- Premium animated counters (Est. 2016, 500+ Students, 95%+ Pass Rate, 15 Max Students/Batch)
- Viewport-triggered animation using IntersectionObserver

### Phase 4: Programmes Section
- 4 programme cards: School Tuition, JEE Preparation, NEET Preparation, Language Learning
- Each card: title, description, key highlights, Learn More button, Enquire Now button
- Consistent card dimensions and design

### Phase 5: Why Choose Us Section
- 6 benefit cards: Experienced Teachers, Small Batch Learning, Personalised Attention, Regular Assessments, English & Tamil Teaching, Flexible Batch Timings
- Professional icons, short headings, clear descriptions

### Phase 6: Education Boards Section
- 6 board cards: CBSE, ICSE/ISC, Tamil Nadu State Board, Tamil Nadu Matriculation, IB, Cambridge IGCSE
- Individual cards with board names, descriptions, icons
- Responsive layout

### Phase 7: Teaching Methodology
- 5-step horizontal timeline on desktop, vertical on mobile
- Steps: Conceptual Clarity, Daily Practice, Weekly Assessment, Performance Analysis, Personalised Improvement

### Phase 8: JEE & NEET Section
- Premium section with two large cards
- JEE: JEE Main, JEE Advanced, Physics, Chemistry, Mathematics, Practice tests, Mock exams
- NEET: NEET UG, Physics, Chemistry, Biology, NCERT prep, Previous year questions, Mock exams
- Individual enquiry buttons

### Phase 9: Faculty Section
- Professional faculty profile cards
- Each card: photo, name, qualification, subjects, experience, short intro
- "View All Faculty" button

### Phase 10: Student Achievements
- Premium achievement section with filters (School Tuition, JEE, NEET)
- Student photo, name, examination, year, achievement, testimonial
- Verified achievements only

### Phase 11: Pricing Section
- Pricing cards: School Tuition, JEE Preparation, NEET Preparation, Language Courses
- Fee, duration, subjects, batch information, demo availability, enquiry button
- Display approved pricing only

### Phase 12: Parent Testimonials
- Modern testimonial slider
- Parent name, student class/programme, feedback, rating (where supported)
- No fake reviews

### Phase 13: Free Demo Enquiry Section
- High-converting form with validation
- Fields: Name, Phone, Email, Student Class, Education Board, Programme Interested In, Preferred Learning Time, Message
- Buttons: Submit Enquiry, WhatsApp Us, Call Now
- Loading state, success message, error handling, privacy consent

### Phase 14: FAQ Section
- Accordion-based with 10 suggested questions
- Accurate answers from academy information

### Phase 15: Contact Section
- Academy address: Perumbakkam, Chennai – 600100
- Phone: +91 95974 37333
- Email: globalminds.learn@gmail.com
- Google Maps, WhatsApp, phone call, email buttons
- Working hours

### Phase 16: Footer Redesign
- 5 columns: Academy description, Programmes, Learning Resources, Contact Info, Quick Links
- Privacy Policy, Terms & Conditions, Refund Policy, Social links, Copyright

### Phase 17: Responsive Design
- Desktop, laptop, tablet, Android, iPhone
- Mobile: responsive nav, no horizontal overflow, readable typography, card stacking, touch-friendly buttons, floating WhatsApp

### Phase 18: Animations
- Scroll reveal, smooth scrolling, card hover effects, button transitions
- Animated counters, testimonial slider, FAQ accordion
- Reduced-motion support

### Phase 19: SEO Optimisation
- Page titles, meta descriptions, Open Graph tags
- Semantic HTML, heading hierarchy, image alt attributes
- Canonical URLs, XML sitemap, robots.txt
- Local business and educational organisation structured data
- Natural keyword targeting

### Phase 20: Performance Optimisation
- Lazy loading, optimized images, responsive images
- Code splitting, component reuse, reduced dependencies
- Efficient API calls, proper loading states
- Target strong Lighthouse scores

### Phase 21: Technical Quality
- Run application, check all routes, test navigation links
- Test form submissions, check API integrations
- Check console errors, responsive layouts, image loading
- Button functionality, accessibility, SEO metadata
- Fix all issues

### Phase 22: Final Delivery
- Summary of changes
- Updated page structure
- New reusable components
- UI/UX improvements
- Bug fixes
- Responsive testing results
- Performance improvements
- Remaining issues