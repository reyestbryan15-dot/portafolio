/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        purpleTheme: {
          bg: '#1e1b4b',
          card: '#312e81',
          text: '#f5f3ff',
          textMuted: '#c7d2fe',
          primary: '#a78bfa',
          primaryHover: '#c084fc',
          accent: '#f43f5e',
          border: '#4338ca'
        }
      }
    },
  },
  plugins: [],
}