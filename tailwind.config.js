/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F3EC',
        surface: '#EFE8DD',
        paper: '#FFFFFF',
        ink: {
          DEFAULT: '#16241F',
          soft: '#2B3B35',
          muted: '#4E5E57',
        },
        dog: {
          DEFAULT: '#C86135',
          soft: '#F3E1D6',
          deep: '#8F3F1E',
        },
        cat: {
          DEFAULT: '#3B6655',
          soft: '#DDE8E2',
          deep: '#244236',
        },
        bird: {
          DEFAULT: '#1F6B88',
          soft: '#D9EBF1',
          deep: '#134659',
        },
        gold: {
          DEFAULT: '#C9973B',
          soft: '#F5EBD4',
        },
        emergency: {
          DEFAULT: '#B43B2E',
          soft: '#F8DFDC',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 24px 60px -28px rgba(22, 36, 31, 0.22)',
        soft: '0 10px 30px -14px rgba(22, 36, 31, 0.14)',
        pill: '0 8px 24px -10px rgba(22, 36, 31, 0.2)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
