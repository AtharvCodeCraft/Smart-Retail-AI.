/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {

        primary:"#F97316",

        secondary:"#EA580C",

        background: "#0B1120",

        card: "#1E293B",

        sidebar: "#111827",

        border: "#334155",

        text: "#F8FAFC",

        muted: "#94A3B8",

        success: "#22C55E",

        warning: "#F59E0B",

        danger: "#EF4444",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },

      borderRadius: {
        xl2: "20px",
      },

      boxShadow: {
        card:
          "0 10px 40px rgba(0,0,0,.25)",

        glow:
          "0 0 30px rgba(37,99,235,.30)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
}