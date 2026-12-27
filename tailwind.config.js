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
      // Named in DESIGN.md: text on the sunset backdrop, and every card face.
      colors: { "ember-ink": "#431407", "card-cream": "#fffaf3" },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
