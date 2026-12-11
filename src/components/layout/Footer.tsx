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
    { label: 'Language Hub',          href: '/languages' },
  ],
  'Learning Modes': [
    { label: 'Student Login',         href: '/login' },
    { label: 'Student / Parent Register', href: '/register' },
  ],
  Resources: [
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
    <footer className="relative overflow-hidden border-t border-brand-100 bg-gradient-to-b from-brand-950 via-brand-900 to-[#031013] text-slate-300">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(231,173,63,0.12),transparent_28rem)]" />
      <div className="relative">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-bold text-white mb-4 text-sm tracking-wide">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-300 hover:text-accent-300 font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Global Minds Academy, Perumbakkam, Chennai, Tamil Nadu, India. All rights reserved.</p>
          <p>Enquiries: +91 95974 37333 · globalminds.learn@gmail.com</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
