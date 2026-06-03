/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/views/**/*.handlebars",
    "./src/public/js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E63946',
        secondary: '#F4A261',
        cream: '#FFF8F0',
      }
    },
  },
  plugins: [],
}