/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

// Mid shades (500–700) are deepened so white text on solid or gradient
// surfaces clears WCAG AA. 50–400 and 800–950 keep Tailwind's values.
const deepBlue = { ...colors.blue, 500: '#2563EB', 600: '#1D4ED8', 700: '#1E40AF' };
const deepSky = { ...colors.sky, 500: '#0369A1', 600: '#075985', 700: '#0C4A6E' };
const deepEmerald = { ...colors.emerald, 500: '#047857', 600: '#047857', 700: '#065F46' };
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand-family remaps: each scale keeps its light→dark order, so contrast
        // designed into every page is preserved while legacy teal/violet/amber
        // utilities render in the navy · royal blue · sky palette.
        teal: deepSky,
        cyan: deepSky,
        indigo: deepBlue,
        violet: deepBlue,
        amber: deepBlue,
        orange: deepBlue,
        blue: deepBlue,
        sky: deepSky,
        emerald: deepEmerald,
        rose: { ...colors.rose, 500: '#E11D48', 600: '#BE123C' },
        pink: { ...colors.pink, 500: '#BE185D', 600: '#9D174D' },
        fuchsia: { ...colors.fuchsia, 500: '#A21CAF', 600: '#86198F' },
        purple: { ...colors.purple, 500: '#7E22CE', 600: '#6B21A8' },
        // Muted text darkened slightly to meet WCAG AA (4.5:1) on light washes.
        slate: { ...colors.slate, 500: '#56657A' },
        gray: { ...colors.gray, 500: '#5B6270' },
        // Shared Global Minds Academy palette
        brand: {
          50:  '#F5F7FB',
          100: '#EAF3FF',
          200: '#D6E7FF',
          300: '#93C5FD',
          400: '#38BDF8',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
          800: '#102A43',
          900: '#102A43',
          950: '#102A43',
        },
        accent: {
          50:  '#EFF8FF',
          100: '#EAF3FF',
          200: '#BAE6FD',
          300: '#38BDF8',
          400: '#38BDF8',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
          800: '#102A43',
          900: '#102A43',
          950: '#102A43',
        },
        logoRed: {
          50: '#fff4f4',
          100: '#ffe1e1',
          200: '#ffc5c5',
          300: '#f59292',
          400: '#e95d60',
          500: '#d03032',
          600: '#b92227',
          700: '#981b20',
          800: '#7d191d',
          900: '#68191c',
          950: '#39090b',
        },
        navy: {
          800: '#163A63',
          900: '#102A43',
        },
        success: {
          50:  '#f0fdf4',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
        warning: {
          50:  '#fffbeb',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        danger: {
          50:  '#fef2f2',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans:    ['var(--font-inter)',  'Inter',  'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-display)', 'Plus Jakarta Sans', 'Inter',     'system-ui',     'sans-serif'],
      },
      animation: {
        'fade-in':        'fadeIn 0.5s ease-out',
        'fade-up':        'fadeUp 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'scale-in':       'scaleIn 0.3s ease-out',
        'pulse-soft':     'pulseSoft 2s ease-in-out infinite',
        'float':          'float 6s ease-in-out infinite',
        'shimmer':        'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn:       { '0%': { opacity: '0' },                                  '100%': { opacity: '1' } },
        fadeUp:       { '0%': { opacity: '0', transform: 'translateY(20px)' },   '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideInRight: { '0%': { opacity: '0', transform: 'translateX(20px)' },   '100%': { opacity: '1', transform: 'translateX(0)' } },
        scaleIn:      { '0%': { opacity: '0', transform: 'scale(0.95)' },        '100%': { opacity: '1', transform: 'scale(1)' } },
        pulseSoft:    { '0%, 100%': { opacity: '1' },                             '50%':  { opacity: '0.8' } },
        float:        { '0%, 100%': { transform: 'translateY(0)' },              '50%':  { transform: 'translateY(-10px)' } },
        shimmer:      { '0%': { backgroundPosition: '-200% 0' },                 '100%': { backgroundPosition: '200% 0' } },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(135deg, #061331 0%, #17348a 45%, #2563eb 100%)',
        'premium-gold': 'linear-gradient(135deg, #7dd3fc 0%, #38bdf8 50%, #0ea5e9 100%)',
        'premium-teal': 'linear-gradient(135deg, #0b1f4b 0%, #1e40af 55%, #2563eb 100%)',
      },
    },
  },
  plugins: [],
};
