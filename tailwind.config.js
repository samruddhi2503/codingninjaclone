/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF6D00",   // primary CTA
          orangeDark: "#E85F00",
          blue: "#1E88E5",     // accents
          slate: "#0F172A",    // headings
        },
      },
      fontFamily: {
        sans: ["Poppins", "Inter", "system-ui", "Segoe UI", "Roboto", "Ubuntu", "Cantarell", "sans-serif"],
      },
      boxShadow: {
        dropdown: "0 20px 40px -20px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};
