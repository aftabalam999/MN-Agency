/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#9b2cf5',
        background: '#fff5fa',
        card: '#FFFFFF',
        'text-primary': '#1F2937',
        'text-secondary': '#6B7280',
        mnviolet: '#9b2cf5',
        mnlav: '#f3e6ff',
        mnink: '#2c2541',
        mnpink: '#ff2d87',
        mnorange: '#ff8a1f',
        mnplum: '#3b0d4a',
        mnblush: '#ffe0ef',
        mnline: '#eadff0',
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '20px',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}
