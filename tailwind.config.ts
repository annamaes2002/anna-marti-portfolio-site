import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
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
  plugins: [animate],
} satisfies Config;
