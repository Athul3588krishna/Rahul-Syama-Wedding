/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          950: '#160206',
          900: '#2d040d',
          800: '#4a0815',
          700: '#680d1f',
          600: '#84162c',
        },
        gold: {
          50: '#fffdf2',
          100: '#fdf5d7',
          200: '#f6e29c',
          300: '#e7c45e',
          400: '#d4af37',
          500: '#b3891c',
          600: '#8a6412',
          700: '#63450a',
        },
        ivory: {
          50: '#fffdf7',
          100: '#fdf6e7',
          200: '#f5e8cc',
          300: '#ead6ae',
        },
        sandalwood: {
          50: '#faf4ea',
          100: '#f0e2ca',
          200: '#e2c99f',
          300: '#cfa974',
          400: '#b98b4f',
          500: '#9c6e37',
          600: '#785024',
          700: '#553616',
          800: '#39220d',
        },
        temple: {
          green: '#1e4d38',
          leaf: '#2d6a4f',
          teak: '#3b1c0e',
          wood: '#572a16',
        },
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        malayalam: ['"Noto Serif Malayalam"', '"Noto Sans Malayalam"', 'serif'],
        malayalamSans: ['"Noto Sans Malayalam"', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 32px rgba(212, 175, 55, 0.35)',
        'temple-card': '0 28px 70px rgba(0, 0, 0, 0.72), inset 0 0 42px rgba(212, 175, 55, 0.14)',
      },
    },
  },
  plugins: [],
}
