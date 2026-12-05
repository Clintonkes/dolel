import { site } from './src/config/site.js';

/** Colours and fonts come from src/config/site.js. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: { xs: '420px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        ...site.colors,
        // Tints derived from the five brand colours.
        'ash-2': '#F6F5F2', // lightest ash surface
        'ash-3': '#DCDAD3', // deeper ash
        line: '#E2E0D9', // hairlines on white
        'lemon-soft': '#FBF4BF', // lemon wash
        'lemon-ink': '#6E6000', // lemon-family text on white (AA)
        rust: '#A33A1B', // errors (AA on white)
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, 'ui-serif', 'Georgia', 'serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { frame: '86rem', prose: '42rem' },
      borderRadius: { card: '1.75rem' },
      letterSpacing: { label: '0.16em' },
      fontSize: {
        mega: ['clamp(3rem, 7.6vw, 7.5rem)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
        huge: ['clamp(2.4rem, 5vw, 4.6rem)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
      },
      keyframes: {
        enter: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        spin: { to: { transform: 'rotate(360deg)' } },
        wipe: { from: { transform: 'scaleX(0)', opacity: '1' }, '70%': { transform: 'scaleX(1)', opacity: '1' }, to: { transform: 'scaleX(1)', opacity: '0' } },
      },
      animation: {
        enter: 'enter 0.55s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.25s ease-out both',
        'spin-slow': 'spin 60s linear infinite',
        wipe: 'wipe 0.8s cubic-bezier(0.6,0,0.2,1) both',
      },
    },
  },
  plugins: [],
};
