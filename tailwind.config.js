/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}", // Tells Tailwind to scan your React files
  ],
  theme: {
    extend: {
      colors: {
        brandGreen: "#218341",
        brandOrange: "#fc8019",
        success: "#218341",
        error: "#e11d48",
        darkOverlay: "#121216",
      },
    },
  },
  plugins: [],
};
