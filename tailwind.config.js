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
        // Tints derived from the five brand colours. Every text pairing passes WCAG AA.
        paper: '#FFFDF8', // cards on canvas
        line: '#DCD2BF', // hairlines on canvas and sand
        muted: '#575B74', // secondary text on canvas, sand and paper
        'ink-2': '#2B2F55', // cards on ink
        'line-dark': '#3B4070', // hairlines on ink
        mist: '#BBBED6', // secondary text on ink
        'lagoon-deep': '#07524C', // lagoon hover
        'lagoon-soft': '#7FD8CC', // lagoon text on ink
        alert: '#B42318', // errors on light
        'alert-soft': '#FFA28C', // errors on ink
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { frame: '78rem', prose: '42rem' },
      letterSpacing: { tag: '0.16em' },
      fontSize: {
        giant: ['clamp(2.5rem, 5.6vw, 5.4rem)', { lineHeight: '1', letterSpacing: '-0.035em' }],
        mega: ['clamp(2.2rem, 4.6vw, 4.25rem)', { lineHeight: '1.03', letterSpacing: '-0.03em' }],
        huge: ['clamp(1.9rem, 3.4vw, 3.1rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
      },
      borderRadius: { leaf: '2rem', 'leaf-sm': '0.9rem' },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        grow: { from: { transform: 'scaleX(0)' }, '60%': { transform: 'scaleX(1)', opacity: '1' }, to: { transform: 'scaleX(1)', opacity: '0' } },
        sway: { '0%,100%': { transform: 'rotate(-8deg)' }, '50%': { transform: 'rotate(8deg)' } },
      },
      animation: {
        rise: 'rise 0.6s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.25s ease-out both',
        grow: 'grow 0.8s cubic-bezier(0.6,0,0.2,1) both',
        sway: 'sway 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
