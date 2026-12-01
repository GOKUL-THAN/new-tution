import {
  BookOpen,
  ClipboardCheck,
  Languages,
  LineChart,
  MessageCircleQuestion,
  Video,
} from 'lucide-react';

const benefits = [
  {
    icon: BookOpen,
    title: 'Subject-first learning',
    description: 'Explore topics and class resources designed to make core ideas easier to understand.',
  },
  {
    icon: ClipboardCheck,
    title: 'Practice with purpose',
    description: 'Use quizzes and practice material to check understanding and build consistency.',
  },
  {
    icon: Video,
    title: 'Flexible study support',
    description: 'Find learning options and resources that fit around a student’s school schedule.',
  },
  {
    icon: MessageCircleQuestion,
    title: 'Help when you need it',
    description: 'Families can reach our team to ask questions about classes and learning pathways.',
  },
  {
    icon: Languages,
    title: 'English and Tamil',
    description: 'Choose learning support in English or Tamil for a more comfortable experience.',
  },
  {
    icon: LineChart,
    title: 'Track your progress',
    description: 'Use practice results to see what is going well and what to revisit next.',
  },
];

export default function LearningBenefitsSection() {
  return (
    <section className="section-padding bg-white" id="learning-benefits">
      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-700">
            A complete learning experience
          </p>
          <h2 className="section-title mb-4">
            Make every study session <span className="gradient-text">count</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Practical learning support for students, with clear next steps for parents too.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-lg"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-brand-700">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mb-2 font-display text-lg font-bold text-slate-900">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
