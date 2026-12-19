/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0B",
        coal: "#161616",
        bone: "#F6F6EE",
        // Neon lime brand accent (see src/lib/theme.js).
        sun: "rgb(var(--sun) / <alpha-value>)",
        flame: "#FF4D2E",
        mint: "#7DF0B0",
        ruby: "#D7263D",
      },
      // Sharper corners than the other clothing sites: "sticker" look.
      borderRadius: { xl: "6px", "2xl": "8px", "3xl": "10px" },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
