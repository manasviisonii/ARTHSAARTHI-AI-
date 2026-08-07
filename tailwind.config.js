/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A",
        sidebar: "#1E293B",
        accent: "#6366F1",
      },
    },
  },
  plugins: [],
}
