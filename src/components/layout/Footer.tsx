import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, Phone, Clock, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

const footerLinks = {
  Programmes: [
    { label: 'School Tuition (6–12)', href: '/school-tuition' },
    { label: 'JEE Preparation',       href: '/jee' },
    { label: 'JEE Main',              href: '/jee-main' },
    { label: 'JEE Advanced',          href: '/jee-advanced' },
    { label: 'NEET Preparation',      href: '/neet' },
    { label: 'Entrance Exams',        href: '/entrance-exams' },
    { label: 'Olympiads',             href: '/olympiads' },
    { label: 'Scholarships',          href: '/scholarships' },
    { label: 'Batches',               href: '/batches' },
    { label: 'All Courses',           href: '/courses' },
  ],
  'Education Boards': [
    { label: 'All Boards (6–12)',     href: '/boards' },
    { label: 'CBSE Board',            href: '/boards/cbse' },
    { label: 'ICSE Board',            href: '/boards/icse' },
    { label: 'IB',                   href: '/boards/ib' },
    { label: 'IGCSE',                href: '/boards/igcse' },
    { label: 'Classes 6–12',          href: '/classes' },
    { label: 'Online Learning',       href: '/online-learning' },
    { label: 'Offline Classes',       href: '/offline-classes' },
  ],
  Resources: [
    { label: 'Free Resources',        href: '/free-resources' },
    { label: 'NCERT Solutions',       href: '/ncert-solutions' },
    { label: 'Previous Year Papers',  href: '/previous-year-papers' },
    { label: 'Official Resources',    href: '/official-resources' },
    { label: 'Exam Calendar',         href: '/exam-calendar' },
    { label: 'Practice Hub',          href: '/practice' },
    { label: 'Diagnostic Test',       href: '/diagnostic-test' },
    { label: 'College Guide',         href: '/college-guide' },
    { label: 'Career Paths',          href: '/career-paths' },
  ],
  Company: [
    { label: 'About Us',              href: '/about' },
    { label: 'Blog',                  href: '/blog' },
    { label: 'Contact',               href: '/contact' },
    { label: 'Admissions',            href: '/admissions' },
    { label: 'FAQ',                   href: '/faq' },
  ],
  Legal: [
    { label: 'Privacy Policy',        href: '/privacy' },
    { label: 'Terms of Service',      href: '/terms' },
    { label: 'Refund Policy',         href: '/refund-policy' },
    { label: 'Cookie Policy',         href: '/cookie-policy' },
    { label: 'Content Licensing',     href: '/content-licensing' },
    { label: 'Accessibility',         href: '/accessibility' },
  ],
};

const socials = [
  { Icon: Facebook,  label: 'Facebook',  href: 'https://www.facebook.com/globalmindsacademy' },
  { Icon: Twitter,   label: 'Twitter',   href: 'https://twitter.com/globalmindsacad' },
  { Icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/globalmindsacademy' },
  { Icon: Youtube,   label: 'YouTube',   href: 'https://www.youtube.com/@globalmindsacademy' },
  { Icon: Linkedin,  label: 'LinkedIn',  href: 'https://www.linkedin.com/company/globalmindsacademy' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200/90 text-slate-700">

      {/* ── Main Footer ─────────────────────────────────────────── */}
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3.5 mb-5 group">
              <Image
                src="/logo-new.png"
                alt="Global Minds Academy"
                width={216}
                height={54}
                className="transition-transform group-hover:scale-105"
              />
            </Link>

            <p className="text-sm text-slate-600 mb-6 max-w-xs leading-relaxed">
              Comprehensive education platform for Indian students — school tuition,
              competitive exam preparation, and personalised learning.
              Serving students across Tamil Nadu and India.
            </p>

            {/* Contact details */}
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3 text-slate-600">
                <MapPin className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <span className="leading-snug">Perumbakkam Main Road, Near Bus Terminus,<br />Perumbakkam, Chennai – 600 100, Tamil Nadu</span>
              </div>
              <a href="tel:+919150001234" className="flex items-center gap-3 text-slate-600 hover:text-teal-700 font-medium transition-colors">
                <Phone className="w-4 h-4 text-teal-700 shrink-0" />
                <span>+91 91500 01234</span>
              </a>
              <a href="mailto:info@globalmindsacademy.in" className="flex items-center gap-3 text-slate-600 hover:text-teal-700 font-medium transition-colors">
                <Mail className="w-4 h-4 text-teal-700 shrink-0" />
                <span>info@globalmindsacademy.in</span>
              </a>
              <div className="flex items-center gap-3 text-slate-500">
                <Clock className="w-4 h-4 text-teal-700 shrink-0" />
                <span>Mon–Sat · 8 AM – 8 PM</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-bold text-slate-900 mb-4 text-sm tracking-wide">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 hover:text-teal-700 font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────── */}
      <div className="border-t border-slate-200">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} Global Minds Academy · Perumbakkam, Chennai, Tamil Nadu.
            Independent educational platform. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-teal-600 hover:text-white hover:border-teal-600 shadow-sm transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
