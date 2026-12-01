import { BookOpen, GraduationCap, FlaskConical, Stethoscope } from 'lucide-react';

const pathways = [
  {
    icon: BookOpen,
    label: 'School tuition',
    desc: 'Classes 6–12',
    color: 'bg-brand-100 text-brand-600',
  },
  {
    icon: GraduationCap,
    label: 'Board learning',
    desc: 'CBSE, ICSE, IB and IGCSE',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: FlaskConical,
    label: 'JEE preparation',
    desc: 'Main and Advanced',
    color: 'bg-yellow-100 text-yellow-700',
  },
  {
    icon: Stethoscope,
    label: 'NEET UG',
    desc: 'Medical entrance preparation',
    color: 'bg-emerald-100 text-emerald-700',
  },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-brand-50/50 via-slate-50 to-white border-y border-slate-200/80">
      <div className="container-wide">

        {/* Section label */}
        <p className="text-center text-xs uppercase tracking-widest text-brand-700 font-bold mb-10">
          Learning pathways at Global Minds Academy
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pathways.map((pathway) => (
            <div
              key={pathway.label}
              className="text-center group bg-white/95 border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-300 transition-all"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${pathway.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-sm`}
              >
                <pathway.icon className="w-7 h-7" />
              </div>
              <div className="font-bold text-slate-800 text-sm mb-1">{pathway.label}</div>
              <div className="text-xs text-brand-600 font-semibold">{pathway.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
