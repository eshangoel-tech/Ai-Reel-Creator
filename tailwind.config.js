/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        saffron: '#f97316',
        glow: '#fb923c',
        pink: '#ec4899',
      },
      backgroundImage: {
        'app-gradient': 'linear-gradient(135deg, #1a0533 0%, #2d0b5a 50%, #0f0f23 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
