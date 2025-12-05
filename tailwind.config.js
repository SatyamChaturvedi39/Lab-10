// tailwind.config.js
const config = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
    "./pages/**/*.{ts,tsx,js,jsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdfa",
          100: "#e6fffa",
          500: "#0ea5a4",
          700: "#0b8b88"
        }
      }
    }
  },
  plugins: []
};

export default config;