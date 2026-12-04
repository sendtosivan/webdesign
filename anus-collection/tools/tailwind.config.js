/* Rebuild css/tailwind.css after changing classes in index.html or js/main.js:
   npx tailwindcss@3 -c tools/tailwind.config.js -i tools/input.css -o css/tailwind.css --minify   */
module.exports = {
  content: ['./index.html', './js/main.js'],
  theme: {
    extend: {
      colors: {
        wine:  { DEFAULT: '#3b0e15', 700: '#4d1520', 600: '#5e1c28', 900: '#26080d' },
        gold:  { DEFAULT: '#c79b72', light: '#e6c7a6', dark: '#a87b52' },
        cream: { DEFAULT: '#faf5ef', 200: '#f3ebe1' },
        blush: { DEFAULT: '#f4dfd9', 300: '#ecc9bf' },
        ink:   '#2a1d1f'
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Didot', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        script: ['"Pinyon Script"', 'cursive']
      }
    }
  }
};
