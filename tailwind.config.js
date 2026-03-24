/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f7ff",
          100: "#e9edff",
          200: "#cdd5ff",
          300: "#a9b8ff",
          400: "#748dff",
          500: "#4869ff",
          600: "#273ef5",
          700: "#1f31cc",
          800: "#1a2aa3",
          900: "#182781",
        },
      },
      boxShadow: {
        card: "0 10px 35px rgba(15, 23, 42, 0.12)",
      },
    },
  },
  plugins: [],
};
