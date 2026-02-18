/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0D9488", // Teal-600
          secondary: "#E0F2F1", // Teal-50
          accent: "#F59E0B", // Amber-500
          dark: "#111827", // Gray-900
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
