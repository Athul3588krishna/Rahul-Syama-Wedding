/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aqua: {
          50: '#f1f9fc',
          100: '#deeff5',
          200: '#c8e4ee',
          300: '#a9d5e4',
          400: '#84bfd4',
          500: '#5ba2bc',
        },
        peacock: {
          950: '#071b26',
          900: '#0b2938',
          800: '#10394d',
          700: '#16516b',
          600: '#1b6d8f',
          500: '#2591b8',
        },
        foil: {
          100: '#fff2c2',
          200: '#f6d881',
          300: '#e5bc54',
          400: '#cb992f',
          500: '#a37517',
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Alex Brush"', 'cursive'],
        brush: ['"Alex Brush"', '"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        malayalam: ['"Noto Serif Malayalam"', 'serif'],
      },
      boxShadow: {
        card: '0 28px 70px -18px rgba(7, 27, 38, 0.42), 0 8px 22px -8px rgba(7, 27, 38, 0.25)',
        panel: '0 18px 46px -14px rgba(7, 27, 38, 0.22)',
        seal: '0 10px 30px rgba(7, 27, 38, 0.45), 0 0 22px rgba(37, 145, 184, 0.35)',
      },
    },
  },
  plugins: [],
}
