'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Plus, Loader2 } from 'lucide-react';

interface CourseItem {
  id: string;
  title: string;
  slug: string;
  status: string;
  _count: { enrolments: number };
  modules: {
    id: string;
    title: string;
    number: number;
    lessons: { id: string; title: string; number: number; duration: number | null; isPublished: boolean }[];
  }[];
}

export default function TeacherCoursesPage() {
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modCourseId, setModCourseId] = useState('');
  const [modTitle, setModTitle] = useState('');
  const [lessonModId, setLessonModId] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonContent, setLessonContent] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/teacher/courses');
      if (res.ok) {
        const data = await res.json();
        setCourses(data.courses || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addModule = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/teacher/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'CREATE_MODULE', courseId: modCourseId, title: modTitle }),
    });
    if (res.ok) {
      setModTitle('');
      load();
    }
  };

  const addLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/teacher/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'CREATE_LESSON',
        moduleId: lessonModId,
        title: lessonTitle,
        content: lessonContent,
        videoUrl,
        resourceUrl,
        isPublished: true,
      }),
    });
    if (res.ok) {
      setLessonTitle('');
      setLessonContent('');
      setVideoUrl('');
      setResourceUrl('');
      load();
    }
  };

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Courses &amp; Lesson Builder</h1>
        <p className="text-sm text-gray-500 mt-1">Manage course modules, video lessons, study notes, and PDF resources.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={addModule} className="card p-5 space-y-3">
          <h2 className="font-display font-bold text-sm text-gray-900">Add Course Module</h2>
          <select required value={modCourseId} onChange={(e) => setModCourseId(e.target.value)} className="input-field py-2 text-sm">
            <option value="">Select course...</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
          <input required value={modTitle} onChange={(e) => setModTitle(e.target.value)} placeholder="Module title" className="input-field py-2 text-sm" />
          <button type="submit" className="btn-primary text-xs px-4 py-2"><Plus className="w-3.5 h-3.5" /> Add Module</button>
        </form>

        <form onSubmit={addLesson} className="card p-5 space-y-3">
          <h2 className="font-display font-bold text-sm text-gray-900">Add Lesson to Module</h2>
          <select required value={lessonModId} onChange={(e) => setLessonModId(e.target.value)} className="input-field py-2 text-sm">
            <option value="">Select module...</option>
            {courses.flatMap((c) => c.modules.map((m) => (
              <option key={m.id} value={m.id}>{c.title} — Module {m.number}: {m.title}</option>
            )))}
          </select>
          <input required value={lessonTitle} onChange={(e) => setLessonTitle(e.target.value)} placeholder="Lesson title" className="input-field py-2 text-sm" />
          <input type="url" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} placeholder="Optional embed video URL" className="input-field py-2 text-sm" />
          <input type="url" value={resourceUrl} onChange={(e) => setResourceUrl(e.target.value)} placeholder="Optional PDF notes URL" className="input-field py-2 text-sm" />
          <textarea rows={2} value={lessonContent} onChange={(e) => setLessonContent(e.target.value)} placeholder="Lesson notes / explanation" className="input-field py-2 text-sm" />
          <button type="submit" className="btn-primary text-xs px-4 py-2"><Plus className="w-3.5 h-3.5" /> Publish Lesson</button>
        </form>
      </div>

      {loading ? (
        <div className="card p-10 text-center"><Loader2 className="w-6 h-6 animate-spin text-brand-600 mx-auto" /></div>
      ) : (
        <div className="space-y-4">
          {courses.map((c) => (
            <div key={c.id} className="card p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-gray-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-brand-600" /> {c.title}
                </h3>
                <span className="text-xs text-gray-500">{c._count.enrolments} students · {c.status}</span>
              </div>
              {c.modules.map((m) => (
                <div key={m.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="font-semibold text-xs text-gray-900">Module {m.number}: {m.title}</p>
                  <ul className="mt-1 space-y-1 text-xs text-gray-600 ml-4 list-disc">
                    {m.lessons.map((l) => <li key={l.id}>{l.title} ({l.duration ?? 30}m)</li>)}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
