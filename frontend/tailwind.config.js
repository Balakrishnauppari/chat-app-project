// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // Add dark mode selector for theme toggling
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}