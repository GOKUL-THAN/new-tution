/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

// Palette driven by CSS variables (defined in globals.css) so the whole site
// shares one brand / accent / red system: royal blue + navy, gold, logo red.
const scale = (name, shades) =>
  Object.fromEntries(shades.map((s) => [s, `rgb(var(--gma-${name}-${s}) / <alpha-value>)`]));
const S = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const brand = scale('brand', S);
const accent = scale('accent', S);
const red = scale('red', S);
const purple = scale('purple', S);

module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Legacy utility families remap onto the shared palette.
        blue: brand,
        sky: brand,
        teal: brand,
        indigo: brand,
        brand,
        amber: accent,
        orange: accent,
        yellow: accent,
        accent,
        rose: red,
        logoRed: red,
        violet: purple,
        cyan: colors.cyan,
        midnight: { 900: '#0B1633', 950: '#050C26' },
        electric: { 500: '#2563EB', 600: '#1D4ED8', 700: '#1E40AF' },
        success: { 50: '#f0fdf4', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a' },
        warning: { 50: '#fffbeb', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
        danger: { 50: '#fef2f2', 400: '#f87171', 500: '#ef4444', 600: '#dc2626' },
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-outfit)', 'Outfit', 'Inter', 'system-ui', 'sans-serif'],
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
        'hero-pattern': 'linear-gradient(135deg, #050C26 0%, #1E40AF 55%, #2563EB 100%)',
        'premium-gold': 'linear-gradient(135deg, #F7D98C 0%, #D5A94D 100%)',
        'premium-teal': 'linear-gradient(135deg, #0b1f4b 0%, #1e40af 55%, #2563eb 100%)',
      },
    },
  },
  plugins: [],
};
