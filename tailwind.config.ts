import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        'ink-raised': 'var(--ink-raised)',
        'ink-line': 'var(--ink-line)',
        paper: 'var(--paper)',
        'paper-muted': 'var(--paper-muted)',
        brass: 'var(--brass)',
        'brass-soft': 'var(--brass-soft)',
      },
      fontFamily: {
        display: ['var(--font-display)', '"IBM Plex Sans Thai"', 'serif'],
        sans: ['var(--font-sans)', '"IBM Plex Sans Thai"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightish: '-0.015em',
        wideish: '0.08em',
      },
      backgroundImage: {
        mesh: 'radial-gradient(1200px 600px at 20% -10%, rgba(200,162,74,0.10), transparent 60%)',
      },
      boxShadow: {
        hairline: 'inset 0 1px 0 rgba(245,241,232,0.04)',
        popup:
          '0 30px 80px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(245,241,232,0.06)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 600ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
        fadeIn: 'fadeIn 300ms ease-out both',
        scaleIn: 'scaleIn 400ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
        breathe: 'breathe 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
