/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: { 50: '#fffbeb', 100: '#fef3c7', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
        emerald: { 400: '#34d399', 500: '#10b981', 600: '#059669' },
        rose: { 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48' }
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
      }
    },
  },
  plugins: [],
}