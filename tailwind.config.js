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
        cream: '#FAF8F5',
        'cream-dark': '#F2EEE8',
        indigo: '#4338CA',
        'indigo-dark': '#3730A3',
        coral: '#F97316',
        'coral-dark': '#EA580C',
        charcoal: '#1E293B',
        'charcoal-light': '#475569',
        sage: '#84A98C',
        'sage-dark': '#52796F',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 7vw, 8rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 5rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 3vw, 3rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '50': '12.5rem',
        '54': '13.5rem',
        '58': '14.5rem',
        '62': '15.5rem',
        '66': '16.5rem',
        '70': '17.5rem',
        '128': '32rem',
        '144': '36rem',
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
        'marquee': 'marqueeScroll 30s linear infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'soft-sm': '0 2px 12px rgba(30, 41, 59, 0.06)',
        'soft-md': '0 8px 30px rgba(30, 41, 59, 0.08)',
        'soft-lg': '0 16px 48px rgba(30, 41, 59, 0.10)',
        'soft-xl': '0 28px 70px rgba(30, 41, 59, 0.12)',
        'coral-glow': '0 0 24px rgba(249, 115, 22, 0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};