import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { EDUCATION_BOARDS, CLASS_INFO } from '@/data/education';
import { LANGUAGE_PROFILES } from '@/data/languages';

export const dynamic = 'force-dynamic';

export interface SearchResultItem {
  id: string;
  category:
    | 'courses'
    | 'subjects'
    | 'languages'
    | 'boards'
    | 'classes'
    | 'exams'
    | 'activities'
    | 'colleges'
    | 'faqs';
  title: string;
  subtitle: string;
  description: string;
  href: string;
  badge: string;
}

const SITE_FAQS: { id: string; question: string; answer: string; href: string }[] = [
  {
    id: 'faq-boards',
    question: 'Which school boards does Global Minds Academy support?',
    answer:
      'CBSE, ICSE / ISC, Tamil Nadu State Board (Samacheer Kalvi in English & Tamil medium), TN Matriculation, plus bespoke online IB MYP/DP and Cambridge IGCSE/A Level guidance.',
    href: '/boards',
  },
  {
    id: 'faq-neet-pattern',
    question: 'What is the current NEET UG exam pattern?',
    answer:
      '180 compulsory questions (45 Physics, 45 Chemistry, 90 Biology: 45 Botany + 45 Zoology), 720 marks, 180 minutes (3 hours), +4 / -1 marking, OMR mode, with no optional Section B.',
    href: '/neet',
  },
  {
    id: 'faq-jee-pattern',
    question: 'What is the JEE Main Paper 1 pattern?',
    answer:
      '75 compulsory questions (20 MCQ + 5 compulsory Numerical per subject across Physics, Chemistry, and Mathematics; no optional choices in Section B), 300 marks, 3 hours.',
    href: '/jee-main',
  },
  {
    id: 'faq-languages',
    question: 'Which languages are taught and do you offer JLPT / Goethe / DELF prep?',
    answer:
      'English, Tamil, Japanese (incl. JLPT N5/N4 focus), German (A1–B1 Goethe prep), and French (A1–B1 DELF prep). Official certification exams are conducted by their respective external bodies.',
    href: '/languages',
  },
  {
    id: 'faq-admissions',
    question: 'How do admissions, demo classes, and online/offline batches work?',
    answer:
      'Submit an enquiry or book a free demo class online or at our Perumbakkam, Chennai centre. Counsellors recommend a batch (max 15 students), share schedules/fees, and link your student/parent portal.',
    href: '/admissions',
  },
];

function matchesTokens(haystack: string, tokens: string[], matchAny: boolean): boolean {
  if (tokens.length === 0) return true;
  const lower = haystack.toLowerCase();
  return matchAny
    ? tokens.some((token) => lower.includes(token))
    : tokens.every((token) => lower.includes(token));
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rawQuery = (searchParams.get('q') || '').trim();
    const category = (searchParams.get('category') || 'all').toLowerCase();
    const matchAny = searchParams.get('match') === 'any';
    const tokens = rawQuery
      .toLowerCase()
      .split(/\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    const matches = (text: string) => matchesTokens(text, tokens, matchAny);

    const results: SearchResultItem[] = [];

    const want = (cat: SearchResultItem['category']) => category === 'all' || category === cat;

    if (want('courses')) {
      const courses = await prisma.course.findMany({
        where: { status: 'PUBLISHED' },
        select: {
          id: true,
          slug: true,
          title: true,
          shortDescription: true,
          description: true,
          examCategory: true,
          subject: { select: { name: true } },
          modules: { select: { lessons: { select: { id: true } } } },
        },
        take: 40,
      });
      for (const c of courses) {
        const text = `${c.title} ${c.shortDescription || ''} ${c.description} ${c.examCategory || ''} ${c.subject?.name || ''}`;
        if (matches(text)) {
          const lessonCount = c.modules.reduce((acc, m) => acc + m.lessons.length, 0);
          results.push({
            id: `course-${c.id}`,
            category: 'courses',
            title: c.title,
            subtitle: `${c.subject?.name || c.examCategory || 'Academy Course'} · ${lessonCount} lessons`,
            description: c.shortDescription || c.description.slice(0, 140),
            href: `/courses/${c.slug}`,
            badge: 'Course',
          });
        }
      }
    }

    if (want('subjects')) {
      const subjects = await prisma.subject.findMany({
        where: { isActive: true },
        select: { id: true, slug: true, name: true, description: true },
        orderBy: { name: 'asc' },
      });
      for (const s of subjects) {
        const text = `${s.name} ${s.description || ''}`;
        if (matches(text)) {
          results.push({
            id: `subject-${s.id}`,
            category: 'subjects',
            title: s.name,
            subtitle: 'Academic Subject',
            description: s.description || `Explore ${s.name} syllabus, lessons, and practice sets.`,
            href: `/subjects/${s.slug}`,
            badge: 'Subject',
          });
        }
      }
    }

    if (want('languages')) {
      for (const l of LANGUAGE_PROFILES) {
        const trackText = l.tracks.map((t) => `${t.code} ${t.title}`).join(' ');
        const text = `${l.name} ${l.nativeLabel} ${l.tagline} ${l.intro} ${trackText} ${l.officialExamBody?.examName || ''}`;
        if (matches(text)) {
          results.push({
            id: `lang-${l.slug}`,
            category: 'languages',
            title: `${l.name} Language Programme`,
            subtitle: l.nativeLabel,
            description: l.tagline,
            href: `/languages/${l.slug}`,
            badge: 'Language',
          });
        }
      }
    }

    if (want('boards')) {
      for (const b of EDUCATION_BOARDS) {
        const text = `${b.name} ${b.menuName} ${b.fullName} ${b.curriculum} ${b.description}`;
        if (matches(text)) {
          results.push({
            id: `board-${b.slug}`,
            category: 'boards',
            title: b.menuName,
            subtitle: `${b.fullName} · Classes ${b.classes[0]}–${b.classes[b.classes.length - 1]}`,
            description: b.description,
            href: `/boards/${b.slug}`,
            badge: 'School Board',
          });
        }
      }
    }

    if (want('classes')) {
      for (const cls of CLASS_INFO) {
        const text = `Class ${cls.number} ${cls.stage} ${cls.description} ${cls.subjects.join(' ')}`;
        if (matches(text)) {
          results.push({
            id: `class-${cls.number}`,
            category: 'classes',
            title: `Class ${cls.number}`,
            subtitle: `${cls.stage} · School Tuition`,
            description: cls.description,
            href: `/classes/class-${cls.number}`,
            badge: 'Class',
          });
        }
      }
    }

    if (want('exams')) {
      const exams = await prisma.examCatalogue.findMany({
        where: { isActive: true, category: { not: 'SCHOLARSHIP', mode: 'insensitive' } },
        select: { id: true, slug: true, name: true, shortName: true, category: true, conductingAuth: true, description: true },
        orderBy: { name: 'asc' },
      });
      for (const e of exams) {
        const text = `${e.name} ${e.shortName} ${e.category} ${e.conductingAuth || ''} ${e.description || ''}`;
        if (matches(text)) {
          results.push({
            id: `exam-${e.id}`,
            category: 'exams',
            title: `${e.shortName} — ${e.name}`,
            subtitle: e.conductingAuth || e.category,
            description: e.description || `Eligibility, syllabus, pattern, and preparation roadmap for ${e.shortName}.`,
            href: `/entrance-exams/${e.slug}`,
            badge: 'Exam',
          });
        }
      }
    }

    if (want('activities')) {
      const activities = await prisma.activity.findMany({
        where: { isPublished: true },
        select: { id: true, title: true, category: true, description: true, scheduleText: true },
      });
      for (const a of activities) {
        const text = `${a.title} ${a.category} ${a.description}`;
        if (matches(text)) {
          results.push({
            id: `activity-${a.id}`,
            category: 'activities',
            title: a.title,
            subtitle: `${a.category}${a.scheduleText ? ` · ${a.scheduleText}` : ''}`,
            description: a.description,
            href: '/activities',
            badge: 'Activity',
          });
        }
      }
    }

    if (want('colleges')) {
      const colleges = await prisma.institution.findMany({
        select: { id: true, name: true, type: true, location: true, state: true, description: true },
        take: 30,
      });
      for (const inst of colleges) {
        const text = `${inst.name} ${inst.type} ${inst.location || ''} ${inst.state || ''} ${inst.description || ''}`;
        if (matches(text)) {
          results.push({
            id: `college-${inst.id}`,
            category: 'colleges',
            title: inst.name,
            subtitle: `${inst.type}${inst.location ? ` · ${inst.location}` : ''}`,
            description: inst.description || `Admissions and entrance pathways for ${inst.name}.`,
            href: '/college-guide',
            badge: 'College',
          });
        }
      }
    }

    if (want('faqs')) {
      for (const f of SITE_FAQS) {
        if (matches(`${f.question} ${f.answer}`)) {
          results.push({
            id: f.id,
            category: 'faqs',
            title: f.question,
            subtitle: 'Frequently Asked Question',
            description: f.answer,
            href: f.href,
            badge: 'FAQ',
          });
        }
      }
    }

    if (matchAny && tokens.length > 0) {
      const score = (result: SearchResultItem) => {
        const title = result.title.toLowerCase();
        const subtitle = result.subtitle.toLowerCase();
        const description = result.description.toLowerCase();
        return tokens.reduce(
          (total, token) => total + (title.includes(token) ? 5 : 0)
            + (subtitle.includes(token) ? 3 : 0)
            + (description.includes(token) ? 1 : 0),
          0,
        );
      };
      results.sort((left, right) => score(right) - score(left));
    }

    return NextResponse.json({
      query: rawQuery,
      category,
      total: results.length,
      results: results.slice(0, 60),
    });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json({ error: 'Search failed. Please try again.' }, { status: 500 });
  }
}
