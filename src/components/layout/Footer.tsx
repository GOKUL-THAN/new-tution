import Link from 'next/link';

const footerLinks = {
  Programmes: [
    { label: 'School Tuition',        href: '/school-tuition' },
    { label: 'JEE Preparation',       href: '/jee' },
    { label: 'JEE Main',              href: '/jee-main' },
    { label: 'JEE Advanced',          href: '/jee-advanced' },
    { label: 'NEET Preparation',      href: '/neet' },
    { label: 'Entrance Exams',        href: '/entrance-exams' },
    { label: 'Olympiads',             href: '/olympiads' },
    { label: 'Activities & Clubs',    href: '/activities' },
    { label: 'Language Hub',          href: '/languages' },
    { label: 'All Courses',           href: '/courses' },
  ],
  'Learning Modes': [
    { label: 'Batches & Schedule',    href: '/batches' },
    { label: 'Online Learning',       href: '/online-learning' },
    { label: 'Offline Classes',       href: '/offline-classes' },
    { label: 'Student Login',         href: '/login' },
    { label: 'Student / Parent Register', href: '/register' },
  ],
  Resources: [
    { label: 'Practice Hub',          href: '/practice' },
    { label: 'Diagnostic Test',       href: '/diagnostic-test' },
    { label: 'Study Planner',         href: '/study-planner' },
    { label: 'College Guide',         href: '/college-guide' },
    { label: 'Career Paths',          href: '/career-paths' },
  ],
  Company: [
    { label: 'About Us',              href: '/about' },
    { label: 'Admissions',            href: '/admissions' },
    { label: 'Faculty',               href: '/teachers' },
    { label: 'Results',               href: '/results' },
    { label: 'Contact',               href: '/contact' },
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

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200/90 text-slate-700">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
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
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Global Minds Academy, Perumbakkam, Chennai, Tamil Nadu, India. All rights reserved.</p>
          <p>Enquiries: +91 95974 37333 · globalminds.learn@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
