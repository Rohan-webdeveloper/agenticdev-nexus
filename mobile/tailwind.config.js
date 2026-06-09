/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090B",
        card: "#18181B",
        border: "#27272A",
        accent: {
          cyan: "#00F2FE",
          indigo: "#4FACFE",
        },
      },
    },
  },
  plugins: [],
}
