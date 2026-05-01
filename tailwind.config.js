/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#fdfaf4',
          100: '#faf3e0',
          200: '#f5e6c0',
          300: '#efd49a',
        },
        brown: {
          700: '#6b3f1c',
          800: '#4e2d10',
          900: '#331d08',
        },
        gold: {
          400: '#d4a055',
          500: '#c4893a',
        }
      }
    },
  },
  plugins: [],
}
