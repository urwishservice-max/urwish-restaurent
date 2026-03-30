/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFD700', // Vibrant Yellow (Swiggy style)
          foreground: '#000000',
        },
        secondary: {
          DEFAULT: '#FFFFFF',
          foreground: '#000000',
        },
      },
    },
  },
  plugins: [],
}
