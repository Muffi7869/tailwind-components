/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.html", "./pages/**/*.html"],

  darkMode: "class",

  theme: {
    extend: {
      colors: {
        brand: { 50: "#eef2ff", 500: "#6366f1", 600: "#4f46e5", 700: "#4338ca" },
        triton: { blue: "#182B49", gold: "#C69214" },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": { "0%": { opacity: 0, transform: "translateY(8px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out both",
      },
    },
  },

  plugins: [],
};
