'use client';

import { useEffect, useState } from 'react';
import { Calendar, Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';

interface TaskItem {
  id: string;
  subject: string;
  topic: string;
  day: string;
  durationMins: number;
  done: boolean;
}

interface PlanRecord {
  id: string;
  title: string;
  data: {
    examGoal?: string;
    tasks: TaskItem[];
  };
}

export default function StudentPlannerPage() {
  const [plans, setPlans] = useState<PlanRecord[]>([]);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Physics');
  const [topic, setTopic] = useState('');
  const [day, setDay] = useState('Monday');
  const [durationMins, setDurationMins] = useState(60);

  const load = async () => {
    const res = await fetch('/api/student/study-plans');
    if (res.ok) {
      const data = await res.json();
      setPlans(data.plans || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch('/api/student/study-plans', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        data: {
          examGoal: 'JEE / NEET / Boards',
          tasks: topic
            ? [{ id: crypto.randomUUID(), subject, topic, day, durationMins, done: false }]
            : [],
        },
      }),
    });
    if (res.ok) {
      setTitle('');
      setTopic('');
      load();
    }
  };

  const addTask = async (plan: PlanRecord) => {
    if (!topic.trim()) return;
    const nextTasks = [
      ...(plan.data.tasks || []),
      { id: crypto.randomUUID(), subject, topic, day, durationMins, done: false },
    ];
    await fetch('/api/student/study-plans', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: plan.id, data: { ...plan.data, tasks: nextTasks } }),
    });
    setTopic('');
    load();
  };

  const toggleTask = async (plan: PlanRecord, taskId: string) => {
    const nextTasks = (plan.data.tasks || []).map((t) =>
      t.id === taskId ? { ...t, done: !t.done } : t
    );
    await fetch('/api/student/study-plans', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: plan.id, data: { ...plan.data, tasks: nextTasks } }),
    });
    load();
  };

  const deletePlan = async (id: string) => {
    await fetch(`/api/student/study-plans?id=${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900">Study Planner</h1>
        <p className="text-sm text-gray-500 mt-1">Create weekly study schedules, set chapter goals, and mark completed sessions.</p>
      </div>

      <form onSubmit={createPlan} className="card p-5 grid sm:grid-cols-5 gap-3 items-end">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-gray-600 mb-1">Plan Title *</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Week 1 Physics & Maths" className="input-field py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Subject</label>
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className="input-field py-2 text-sm">
            <option>Physics</option>
            <option>Chemistry</option>
            <option>Mathematics</option>
            <option>Biology</option>
            <option>English</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">First Topic</label>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Kinematics" className="input-field py-2 text-sm" />
        </div>
        <button type="submit" className="btn-primary py-2.5 text-xs">
          <Plus className="w-4 h-4" /> Create Plan
        </button>
      </form>

      {plans.length === 0 ? (
        <div className="card p-10 text-center text-gray-500">
          <Calendar className="w-10 h-10 text-brand-600 mx-auto mb-3" />
          No study plans created yet. Use the form above to start your weekly plan.
        </div>
      ) : (
        <div className="space-y-4">
          {plans.map((plan) => (
            <div key={plan.id} className="card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-gray-900 text-lg">{plan.title}</h2>
                <button type="button" onClick={() => deletePlan(plan.id)} className="text-xs text-red-600 hover:underline inline-flex items-center gap-1">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>

              <div className="space-y-2">
                {(plan.data.tasks || []).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTask(plan, t.id)}
                    className="w-full text-left p-3 rounded-xl border border-gray-100 hover:bg-gray-50 flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="flex items-center gap-2.5">
                      {t.done ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Circle className="w-4 h-4 text-gray-300" />}
                      <span className={t.done ? 'line-through text-gray-400' : 'text-gray-800 font-medium'}>
                        {t.subject}: {t.topic}
                      </span>
                    </span>
                    <span className="text-xs text-gray-400">{t.day} · {t.durationMins}m</span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                <select value={day} onChange={(e) => setDay(e.target.value)} className="input-field max-w-[130px] py-1.5 text-xs">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
                <input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Add topic..."
                  className="input-field max-w-xs py-1.5 text-xs"
                />
                <input
                  type="number"
                  min={15}
                  max={240}
                  value={durationMins}
                  onChange={(e) => setDurationMins(Number(e.target.value))}
                  className="input-field max-w-[90px] py-1.5 text-xs"
                />
                <button type="button" onClick={() => addTask(plan)} className="btn-secondary py-1.5 px-3 text-xs">
                  + Add Task
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
