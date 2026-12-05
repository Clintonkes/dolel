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
        'night-2': '#181B15',
        'loam-2': '#272B23',
        'bone-2': '#DDD6C6',
        'bone-3': '#C9C1AE',
        rule: '#34392E',
        'rule-light': '#BDB5A1',
        'nova-deep': '#4A5410', // nova text colour on bone (AA)
        ember: '#E8835A', // error text on dark
        'ember-deep': '#9A3412', // error text on bone
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, 'ui-serif', 'Georgia', 'serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { frame: '90rem', prose: '42rem' },
      letterSpacing: { label: '0.22em' },
      fontSize: {
        mega: ['clamp(3.2rem, 9vw, 9.5rem)', { lineHeight: '0.92', letterSpacing: '-0.025em' }],
        huge: ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
      },
      keyframes: {
        enter: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        mow: { from: { backgroundPosition: '0 0' }, to: { backgroundPosition: '56px 0' } },
        wipe: { from: { transform: 'scaleX(1)' }, to: { transform: 'scaleX(0)' } },
      },
      animation: {
        enter: 'enter 0.55s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.25s ease-out both',
        mow: 'mow 1.2s linear infinite',
        wipe: 'wipe 0.7s cubic-bezier(0.7,0,0.2,1) both',
      },
    },
  },
  plugins: [],
};
