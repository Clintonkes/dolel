import { site } from './src/config/site.js';

/** Brand colours and fonts come from src/config/site.js. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: { xs: '420px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        ...site.colors,
        // Tints derived from the five brand colours.
        'oak-deep': '#0A0F0C', // footer, deepest panels
        'fern-2': '#27382F', // hover on fern
        rule: '#2E3D35', // hairlines on dark
        chalk: '#FAF7F1', // cards on shell
        'rule-light': '#DCD3C4', // hairlines on shell
        moss: '#535B4F', // muted text on shell and chalk (AA)
        'flare-ink': '#A9390B', // flare-family text on shell (AA)
        'flare-soft': '#FFB48F', // flare tint on dark
        alert: '#A3261A', // errors on light (AA)
        'alert-dark': '#FF9E85', // errors on dark (AA)
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { frame: '84rem', prose: '41rem' },
      letterSpacing: { tag: '0.14em' },
      fontSize: {
        giant: ['clamp(2.9rem, 8.4vw, 8.25rem)', { lineHeight: '0.9', letterSpacing: '-0.045em' }],
        mega: ['clamp(2.5rem, 6vw, 5.75rem)', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        huge: ['clamp(2.1rem, 4.4vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        swipe: {
          '0%': { transform: 'translateX(-101%)' },
          '45%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(101%)' },
        },
        stripe: { to: { backgroundPosition: '88px 0' } },
      },
      animation: {
        rise: 'rise 0.6s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.25s ease-out both',
        swipe: 'swipe 0.85s cubic-bezier(0.7,0,0.2,1) both',
        stripe: 'stripe 1.2s linear infinite',
      },
    },
  },
  plugins: [],
};
