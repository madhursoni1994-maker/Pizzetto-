/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FFB800",
        dark: "#161616",
        cream: "#FFF7EB",
        charcoal: "#1f1f1f",
        greenish: "#2E7D32"
      },
    }
  },
  plugins: [],
};
