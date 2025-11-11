/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/flowbite-react/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          500: '#8b5cf6',
        },
        pink: {
          500: '#ec4899',
        },
        colors: {
          primary: "#0072ff",
          secondary: "#ffeb3b",
          success: "#4caf50",
          info: "#2196f3",
          muted: "#fafafa",
        },// Add more if you use other colors
      },
    },
  },
  plugins: [
    require('tailwindcss-gradients'),
    require('flowbite/plugin'),
  ],
}
