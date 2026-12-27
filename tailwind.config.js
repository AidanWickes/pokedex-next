/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      // Touch screens: `coarse:min-h-11` lifts small controls to a 44px target.
      screens: { coarse: { raw: "(pointer: coarse)" } },
      // The sticker album (DESIGN.md): blue album board, white pages, sunflower bands, navy print ink.
      colors: {
        board: { DEFAULT: "#1b3a8c", deep: "#12296a" },
        page: "#fbfcff",
        sun: "#f6c21c",
        cherry: "#c8102e",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
