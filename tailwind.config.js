/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1B3564',
        blue: '#478CD7',
        olive: '#6B7A3E',
        'warm-white': '#FEFCF8',
        'off-white': '#F4F7FB',
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
        'nunito-sans': ['Nunito Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
