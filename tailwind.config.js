/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // MANIFESTO: Inchiostro (ink), Rosso (signal crimson), Carta (cool bone).
        ink: {
          50: '#F2EEE9',
          100: '#E7E1D6',
          200: '#CFC6B8',
          300: '#ADA08F',
          400: '#8B7768',
          500: '#6A5748',
          600: '#47382C',
          700: '#31261D',
          800: '#201812',
          900: '#15100D',
          950: '#0C0907',
        },
        vermiglio: {
          50: '#FDF1F2',
          100: '#FBE0E2',
          200: '#F7BFC4',
          300: '#F08E97',
          400: '#E03E4D',
          500: '#C81E2B',
          600: '#A81622',
          700: '#8A121C',
          800: '#6E0E17',
          900: '#4F0A10',
        },
        carta: {
          50: '#F6F3EC',
          100: '#EFECE3',
          200: '#E4E0D3',
          300: '#D6D0BF',
          400: '#C3BBA6',
        },
      },
      fontFamily: {
        // Display: Anton, a pressed letterpress shout. Text: Archivo, the workhorse grotesque.
        display: ['Anton', 'Haettenschweiler', 'Arial Narrow', 'sans-serif'],
        sans: ['Archivo', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'press-in': {
          '0%': { opacity: '0', transform: 'translateY(0.6em) rotate(-0.6deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) rotate(0deg)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'press-in': 'press-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
