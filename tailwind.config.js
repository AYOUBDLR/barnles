/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF6FC',
          100: '#D5E8F7',
          200: '#A9D0EF',
          500: '#005DAA',
          600: '#004E8F',
          700: '#003F75',
          800: '#00325E',
        },
        accent: {
          500: '#E31837',
          600: '#C4122D',
        },
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
      },
      animation: {
        breathe: 'breathe 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
