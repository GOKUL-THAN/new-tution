/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Global Minds Academy — New Premium Brand Palette
        brand: {
          50:  '#f0f9fa',
          100: '#d8f1f5',
          200: '#b4e3ec',
          300: '#82cfdc',
          400: '#48b2c4',
          500: '#168b9e',
          600: '#0F4C5C',  // New majestic teal
          700: '#0E3B43',  // New deep logo teal
          800: '#0a2b31',
          900: '#061d22',
          950: '#031013',
        },
        // Gold accent (from new logo leaves & book)
        accent: {
          50:  '#fffdf5',
          100: '#fef7da',
          200: '#fdecb3',
          300: '#fbdc81',
          400: '#f8c646',
          500: '#F5A623',  // Vibrant golden amber
          600: '#D98A12',  // Rich gold
          700: '#b36c0a',
          800: '#8f530e',
          900: '#75440f',
          950: '#452504',
        },
        // Deep Navy / Teal text
        navy: {
          800: '#0E3B43',
          900: '#061d22',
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
        display: ['var(--font-outfit)', 'Outfit', 'Inter',     'system-ui',     'sans-serif'],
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
        'hero-pattern': 'linear-gradient(135deg, #071f2a 0%, #0f4c5c 52%, #087b72 100%)',
        'premium-gold': 'linear-gradient(135deg, #f8ca62 0%, #e7ad3f 50%, #d98a12 100%)',
        'premium-teal': 'linear-gradient(135deg, #087b72 0%, #0f4c5c 55%, #071f2a 100%)',
      },
    },
  },
  plugins: [],
};
