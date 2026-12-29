/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        primary: "#1B1B12",
        secondary: "#4A4A3D",
        accent: { DEFAULT: "#2663EB", deep: "#1B4FD0" },
        tint: { DEFAULT: "#BED0F9", soft: "#E9EFFD" },
      },
    },
  },
  plugins: [],
};
