/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      colors: {
        paper: "#F6F4EE",
        ink: "#1B2A27",
        pine: "#17695A",
        sand: "#E8E4D8",
      },
    },
  },
  plugins: [],
};
