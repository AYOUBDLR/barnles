/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F2F6F3',
          100: '#DCE8E0',
          200: '#B6D0C0',
          500: '#1E4D38',
          600: '#173E2D',
          700: '#123123',
          800: '#0D241A',
        },
        gold: {
          100: '#F6EFE0',
          500: '#B8913D',
          600: '#99762D',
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
