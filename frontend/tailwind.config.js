/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1', // Indigo
        secondary: '#a855f7', // Purple
        background: '#020617', // Slate 950
        surface: '#0f172a', // Slate 900
      }
    },
  },
  plugins: [],
}
