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
          primary: 'var(--luxury-primary)',
          secondary: 'var(--luxury-secondary)',
          bg: 'var(--luxury-bg)',
          surface: 'var(--luxury-surface)',
          surfaceElevated: 'var(--luxury-surface-elevated)',
          text: 'var(--luxury-text)',
          muted: 'var(--luxury-text-muted)',
          accent: 'var(--luxury-accent)',
          accentSoft: 'var(--luxury-accent-soft)',
          border: 'var(--luxury-border)',
          contrastOnAccent: 'var(--luxury-contrast-on-accent)',
          lightBg: 'var(--luxury-light-bg)',
          lightSurface: 'var(--luxury-light-surface)',
          lightText: 'var(--luxury-light-text)',
          lightMuted: 'var(--luxury-light-muted)',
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
