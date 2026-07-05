export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-yellow': '#F2C811',
        'brand-beige': '#FDF8F0',
        'brand-beige-dark': '#F7F1E5',
        'brand-navy': '#0F4C81',
        'brand-navy-dark': '#1A365D',
        'brand-orange': '#FF8A00',
        'brand-blue': '#00A8FF',
      },
      fontFamily: {
        sans: ['"Nunito"', '"Poppins"', 'sans-serif'],
        display: ['"Fredoka One"', '"Baloo 2"', 'cursive', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
