/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cp-bg': '#050505',
        'cp-panel': '#121212',
        'cp-cyan': '#00f3ff',
        'cp-yellow': '#fcee0a',
        'cp-magenta': '#ff0066',
      },
      fontFamily: {
        'cyber': ['Orbitron', 'sans-serif'],
        'mono': ['Share Tech Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}