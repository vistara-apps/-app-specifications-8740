/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          100: '#1a1d29',
          200: '#252836',
          300: '#2d303e',
          400: '#363945',
        },
      },
    },
  },
  plugins: [],
}