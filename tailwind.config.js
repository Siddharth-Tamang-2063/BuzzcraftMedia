/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        title: ['Syne', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#4ade80',
          dark: '#09090b',
        }
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
      }
    },
  },
  plugins: [],
}
