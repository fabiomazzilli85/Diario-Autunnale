/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        autumn: {
          50: '#FFF8DC',  // crema chiaro
          100: '#F5DEB3', // beige
          200: '#DEB887', // tan
          300: '#D2691E', // arancio bruciato
          400: '#C19A6B', // marrone chiaro
          500: '#8B4513', // rosso mattone
          600: '#6B8E23', // verde oliva
          700: '#8B8680', // grigio caldo
        }
      },
      fontFamily: {
        caveat: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
}
