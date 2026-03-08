import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--color-canvas) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-strong': 'rgb(var(--color-surface-strong) / <alpha-value>)',
        paper: 'rgb(var(--color-paper) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-soft': 'rgb(var(--color-accent-soft) / <alpha-value>)',
        highlight: 'rgb(var(--color-highlight) / <alpha-value>)',
        'highlight-soft': 'rgb(var(--color-highlight-soft) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        'border-strong': 'rgb(var(--color-border-strong) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
        code: 'rgb(var(--color-code) / <alpha-value>)',
        'paper-ink': 'rgb(var(--color-paper-ink) / <alpha-value>)',
      },
      boxShadow: {
        panel:
          '0 18px 48px -34px rgba(15, 23, 42, 0.28), 0 8px 18px -14px rgba(15, 23, 42, 0.14)',
        glow: '0 8px 26px -16px rgba(84, 119, 216, 0.4)',
        paper: '0 30px 72px -46px rgba(15, 23, 42, 0.34)',
      },
      fontFamily: {
        sans: ['Manrope', 'Avenir Next', 'Segoe UI', 'sans-serif'],
        serif: ['Newsreader', 'Iowan Old Style', 'Palatino Linotype', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 280ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      typography: () => ({
        DEFAULT: {
          css: {
            maxWidth: 'none',
            '--tw-prose-body': 'rgb(var(--color-paper-ink) / 0.92)',
            '--tw-prose-headings': 'rgb(var(--color-paper-ink) / 1)',
            '--tw-prose-links': 'rgb(var(--color-accent) / 1)',
            '--tw-prose-bold': 'rgb(var(--color-paper-ink) / 1)',
            '--tw-prose-counters': 'rgb(var(--color-muted) / 1)',
            '--tw-prose-bullets': 'rgb(var(--color-accent) / 0.5)',
            '--tw-prose-hr': 'rgb(var(--color-border) / 1)',
            '--tw-prose-quotes': 'rgb(var(--color-paper-ink) / 0.9)',
            '--tw-prose-quote-borders': 'rgb(var(--color-accent) / 0.22)',
            '--tw-prose-captions': 'rgb(var(--color-muted) / 1)',
            '--tw-prose-code': 'rgb(var(--color-paper-ink) / 1)',
            '--tw-prose-pre-code': 'rgb(var(--color-paper-ink) / 0.95)',
            '--tw-prose-pre-bg': 'rgb(var(--color-code) / 1)',
            '--tw-prose-th-borders': 'rgb(var(--color-border-strong) / 1)',
            '--tw-prose-td-borders': 'rgb(var(--color-border) / 1)',
            color: 'rgb(var(--color-paper-ink) / 0.92)',
            h1: {
              fontFamily: 'Newsreader, Iowan Old Style, Palatino Linotype, serif',
              letterSpacing: '-0.03em',
            },
            h2: {
              fontFamily: 'Newsreader, Iowan Old Style, Palatino Linotype, serif',
              letterSpacing: '-0.025em',
            },
            h3: {
              letterSpacing: '-0.02em',
            },
            a: {
              textDecoration: 'none',
              fontWeight: '700',
            },
            'a:hover': {
              textDecoration: 'underline',
            },
            code: {
              borderRadius: '0.55rem',
              paddingInline: '0.38rem',
              paddingBlock: '0.18rem',
              backgroundColor: 'rgb(var(--color-accent-soft) / 0.8)',
              fontWeight: '600',
            },
            'code::before': {
              content: 'none',
            },
            'code::after': {
              content: 'none',
            },
            pre: {
              padding: '0',
              backgroundColor: 'transparent',
              boxShadow: 'none',
            },
            blockquote: {
              fontStyle: 'normal',
              borderInlineStartWidth: '3px',
              borderRadius: '0 1rem 1rem 0',
              paddingInlineStart: '1.05rem',
            },
            'blockquote p:first-of-type::before': {
              content: 'none',
            },
            'blockquote p:last-of-type::after': {
              content: 'none',
            },
            table: {
              tableLayout: 'auto',
              width: '100%',
            },
            th: {
              fontWeight: '700',
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
};

export default config;
