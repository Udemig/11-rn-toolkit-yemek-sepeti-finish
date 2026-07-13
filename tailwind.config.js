/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#EA004B",
        "primary-dark": "#C9003C",
        "primary-light": "#FFF0F4",
        background: "#F7F7F7",
        card: "#FFFFFF",
        "text-primary": "#202020",
        "text-secondary": "#6B6B6B",
        success: "#178A45",
        border: "#E8E8E8",
      },
    },
  },
  plugins: [],
};
