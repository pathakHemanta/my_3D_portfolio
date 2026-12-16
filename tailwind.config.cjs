/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#050816",
        brand: "#7041cd",
        secondary: "#aaa6c3",
        tertiary: "#151030",
        "black-100": "#100d25",
      },
      backgroundImage: {
        "hero-pattern": "url('/herobg.webp')",
      },
    },
  },
};
