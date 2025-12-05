/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kepet: {
          green: {
            DEFAULT: '#1B4D3E',
            light: '#2C5F2D',
            dark: '#0F3A2E',
          },
          gold: {
            DEFAULT: '#D4AF37',
            light: '#E5C158',
            dark: '#B8941F',
          },
          charcoal: {
            DEFAULT: '#2C3E50',
            light: '#34495E',
            dark: '#1A252F',
          },
          brown: '#8B4513',
          cream: '#FAF9F6',
        }
      },
      fontFamily: {
        'heading': ['Montserrat', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
