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
        // Create a dynamic 'accent' color
        accent: 'hsl(var(--accent-hsl) / <alpha-value>)',
      },
      borderRadius: {
        // Create a dynamic 'ui' border radius
        'ui': 'var(--border-radius-base)',
      }
    },
  },
  plugins: [],
}