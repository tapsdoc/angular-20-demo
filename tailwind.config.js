const { createGlobPatternsForDependencies } = require('@nx/angular/tailwind');
const { join } = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    join(__dirname, 'src/**/!(*.stories|*.spec).{ts,html}'),
    ...createGlobPatternsForDependencies(__dirname),
  ],
  important: true,
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        background: 'var(--mat-sys-background)',
        'on-background': 'var(--mat-sys-on-background)',
        primary: {
          DEFAULT: 'var(--mat-sys-primary)',
          container: 'var(--mat-sys-primary-container)',
          on: 'var(--mat-sys-on-primary)',
          'on-container': 'var(--mat-sys-on-primary-container)',
          fixed: 'var(--mat-sys-primary-fixed)',
          'fixed-dim': 'var(--mat-sys-primary-fixed-dim)',
          'on-fixed': 'var(--mat-sys-on-primary-fixed)',
          'on-fixed-variant': 'var(--mat-sys-on-primary-fixed-variant)',
        },
        secondary: {
          DEFAULT: 'var(--mat-sys-secondary)',
          container: 'var(--mat-sys-secondary-container)',
          on: 'var(--mat-sys-on-secondary)',
          'on-container': 'var(--mat-sys-on-secondary-container)',
          fixed: 'var(--mat-sys-secondary-fixed)',
          'fixed-dim': 'var(--mat-sys-secondary-fixed-dim)',
          'on-fixed': 'var(--mat-sys-on-secondary-fixed)',
          'on-fixed-variant': 'var(--mat-sys-on-secondary-fixed-variant)',
        },
        tertiary: {
          DEFAULT: 'var(--mat-sys-tertiary)',
          container: 'var(--mat-sys-tertiary-container)',
          on: 'var(--mat-sys-on-tertiary)',
          'on-container': 'var(--mat-sys-on-tertiary-container)',
          fixed: 'var(--mat-sys-tertiary-fixed)',
          'fixed-dim': 'var(--mat-sys-tertiary-fixed-dim)',
          'on-fixed': 'var(--mat-sys-on-tertiary-fixed)',
          'on-fixed-variant': 'var(--mat-sys-on-tertiary-fixed-variant)',
        },
        error: {
          DEFAULT: 'var(--mat-sys-error)',
          container: 'var(--mat-sys-error-container)',
          on: 'var(--mat-sys-on-error)',
          'on-container': 'var(--mat-sys-on-error-container)',
        },
        outline: {
          DEFAULT: 'var(--mat-sys-outline)',
          variant: 'var(--mat-sys-outline-variant)',
        },
        surface: {
          DEFAULT: 'var(--mat-sys-surface)',
          dim: 'var(--mat-sys-surface-dim)',
          bright: 'var(--mat-sys-surface-bright)',
          container: {
            DEFAULT: 'var(--mat-sys-surface-container)',
            low: 'var(--mat-sys-surface-container-low)',
            lowest: 'var(--mat-sys-surface-container-lowest)',
            high: 'var(--mat-sys-surface-container-high)',
            highest: 'var(--mat-sys-surface-container-highest)',
          },
          tint: 'var(--mat-sys-surface-tint)',
          variant: 'var(--mat-sys-surface-variant)',
        },
        'on-surface': {
          DEFAULT: 'var(--mat-sys-on-surface)',
          variant: 'var(--mat-sys-on-surface-variant)',
        },
        inverse: {
          surface: 'var(--mat-sys-inverse-surface)',
          'on-surface': 'var(--mat-sys-inverse-on-surface)',
          primary: 'var(--mat-sys-inverse-primary)',
        },
        scrim: 'var(--mat-sys-scrim)',
        shadow: 'var(--mat-sys-shadow)',
      },
    },
  },
  plugins: [],
};
