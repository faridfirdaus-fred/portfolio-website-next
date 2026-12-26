import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#171B1F",
          elevated: "#252B31",
        },
        secondary: "#F4F3EF",
        accent: "#0E6B58",
        surface: {
          recessed: "var(--surface-recessed)",
          canvas: "var(--surface-canvas)",
          elevated: "var(--surface-elevated)",
          input: "var(--surface-input)",
        },
      },
      fontFamily: {
        outfit: ['"Outfit"', "sans-serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 1s ease-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
