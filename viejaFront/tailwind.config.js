/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
          brand: "brand", // botones principales
          wine: "#800000", // headers de tablas 
          hoverbrand: "hoverbrand", // hover de links
      },
    },
  },
  plugins: [],
};
