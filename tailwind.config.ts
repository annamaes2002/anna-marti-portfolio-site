import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "#8BA888",
        secondary: "#8ba88880",
        "text-primary": "#2C3338",
        accent: "#6B8F71",
        border: "#E2E8F0",
        // Text colours below are checked against paper and white at 4.5:1 or more (WCAG 1.4.3).
        ink: {
          DEFAULT: "#1C2B24",
          muted: "#4A5A52",
        },
        forest: {
          DEFAULT: "#2E5E4E",
          dark: "#234A3D",
        },
        sage: {
          DEFAULT: "#8BA888",
          light: "#E6EEE5",
        },
        paper: "#F4F7F3",
        line: "#DCE3DA",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ['"Source Serif 4"', "Georgia", "serif"],
      },
      maxWidth: {
        prose: "68ch",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
