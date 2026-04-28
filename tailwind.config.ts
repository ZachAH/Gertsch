import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#081008',
          900: '#102014',
          800: '#1a2e1a',
          700: '#274329',
        },
        ember: '#d4a017',
        sand: '#d7cfbe',
      },
      boxShadow: {
        panel: '0 24px 60px rgba(0, 0, 0, 0.28)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '0.01em',
      },
    },
  },
  plugins: [],
} satisfies Config;
