/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#fbf4f4',
          100: '#f4e4e5',
          200: '#e8c9cc',
          300: '#d7a0a6',
          400: '#bd6f78',
          500: '#9d4c55',
          600: '#83373f',
          700: '#742B32',
          800: '#5c2227',
          900: '#451a1e',
          950: '#2a0f12',
        },
        cream: {
          50: '#fdfbf7',
          100: '#F7F1E7',
          200: '#efe6d6',
          300: '#e3d5ba',
          400: '#d2bf9b',
          500: '#b9a178',
          600: '#97815b',
          700: '#756344',
          800: '#564a33',
          900: '#3a3223',
        },
        olive: {
          50: '#f5f7f2',
          100: '#e7ebdf',
          200: '#d0d9c3',
          300: '#b1bd9d',
          400: '#8f9f76',
          500: '#73845b',
          600: '#59664A',
          700: '#465238',
          800: '#373f2d',
          900: '#2a3023',
          950: '#161a11',
        },
        ochre: {
          50: '#fbf6ee',
          100: '#f5e9d5',
          200: '#ebd1a8',
          300: '#dfb276',
          400: '#cf944c',
          500: '#B98A4E',
          600: '#9a6f36',
          700: '#7a5528',
          800: '#5e4120',
          900: '#422e17',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Lato', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease-out both',
        'slow-zoom': 'slow-zoom 14s ease-out both',
      },
    },
  },
  plugins: [],
};
