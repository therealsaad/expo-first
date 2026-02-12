/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")], // <--- CRITICAL FOR MOBILE
  theme: {
    extend: {},
  },
  plugins: [],
};