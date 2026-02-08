/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#03CFD3',
        'brand-dark': '#02a8ac',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        logo: ['Ubuntu', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
