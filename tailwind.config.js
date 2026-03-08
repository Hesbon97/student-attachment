/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [require("daisyui")],   // <-- add this line

  // optional: pick pretty themes
  daisyui: {
    themes: ["cupcake"],           // or ["light"], ["dark"], etc.
  },
};