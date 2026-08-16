/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#04060a',
        'surface-vault': '#090f1a',
        'surface-card': '#111c2e',
        'accent-cyan': '#06b6d4',
        'accent-emerald': '#10b981',
        'accent-amber': '#f59e0b',
        'accent-rose': '#ef4444',
        'border-vault': '#1c2d4a',
      },
    },
  },
  plugins: [],
}
