/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', '"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        crest: ['"Cinzel"', 'Georgia', 'serif'],
      },
      colors: {
        luxury: {
          primary: 'rgb(var(--luxury-primary-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--luxury-secondary-rgb) / <alpha-value>)',
          bg: 'rgb(var(--luxury-bg-rgb) / <alpha-value>)',
          surface: 'rgb(var(--luxury-surface-rgb) / <alpha-value>)',
          surfaceElevated: 'rgb(var(--luxury-surface-elevated-rgb) / <alpha-value>)',
          text: 'rgb(var(--luxury-text-rgb) / <alpha-value>)',
          muted: 'rgb(var(--luxury-text-muted-rgb) / <alpha-value>)',
          accent: 'rgb(var(--luxury-accent-rgb) / <alpha-value>)',
          accentSoft: 'var(--luxury-accent-soft)',
          border: 'var(--luxury-border)',
          contrastOnAccent: 'rgb(var(--luxury-contrast-on-accent-rgb) / <alpha-value>)',
          contrastOnPrimary: 'rgb(var(--luxury-contrast-on-primary-rgb) / <alpha-value>)',
          lightBg: 'rgb(var(--luxury-light-bg-rgb) / <alpha-value>)',
          lightSurface: 'rgb(var(--luxury-light-surface-rgb) / <alpha-value>)',
          lightText: 'rgb(var(--luxury-light-text-rgb) / <alpha-value>)',
          lightMuted: 'rgb(var(--luxury-light-muted-rgb) / <alpha-value>)',
        },
      },
      letterSpacing: {
        royal: '0.28em',
        editorial: '0.18em',
      },
    },
  },
  plugins: [],
};
