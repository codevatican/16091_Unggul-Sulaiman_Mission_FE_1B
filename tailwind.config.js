/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        'prime' : 'rgba(24, 26, 28, 1)'
    },
  },
  plugins: [],
  }
}
