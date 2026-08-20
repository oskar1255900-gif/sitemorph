/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          gold: "#D4AF37",
          dark: "#050505",
          blue: "#2563eb",
        }
      },
    },
  },
  plugins: [],
}