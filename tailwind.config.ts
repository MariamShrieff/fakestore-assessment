import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecf7f2",
          100: "#d1efe1",
          200: "#a6dfc5",
          300: "#73c9a4",
          400: "#45af84",
          500: "#2b956b",
          600: "#1f7b58",
          700: "#165e44",
          800: "#0f4432",
          900: "#0a2e22"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(2, 44, 24, 0.08)",
      }
    },
  },
  plugins: [],
} satisfies Config;
