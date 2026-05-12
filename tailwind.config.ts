import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050508',
        surface: '#0f0f13',
        accent: {
          DEFAULT: '#991b1b',
          light: '#b91c1c',
          deep: '#7f1d1d',
        },
        text: {
          primary: '#e2e8f0',
          secondary: '#94a3b8',
        },
        border: 'rgba(255,255,255,0.06)',
        glass: 'rgba(15,15,19,0.82)',
      },
      boxShadow: {
        card: '0 10px 25px rgba(0,0,0,0.5), 0 4px 10px rgba(0,0,0,0.3)',
        glow: '0 0 18px rgba(153,27,27,0.4), inset 0 0 0 1px rgba(255,255,255,0.05)',
        nav: '0 -8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)',
        button: '0 4px 16px rgba(153,27,27,0.35), inset 0 1px 0 rgba(255,255,255,0.1)',
      },
      animation: {
        'shimmer': 'shimmer 1.5s infinite',
        'glow-pulse': 'glow-pulse 2s infinite alternate',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'glow-pulse': {
          '0%': { boxShadow: '0 0 8px rgba(153,27,27,0.3)' },
          '100%': { boxShadow: '0 0 18px rgba(153,27,27,0.7)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

export default config;
