/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B1F2A",
        canvas: "#F5F6F8",
        surface: "#FFFFFF",
        border: "#E2E5EB",
        primary: {
          DEFAULT: "#243B6B",
          light: "#34508F",
          dark: "#162548",
        },
        accent: {
          DEFAULT: "#D98E04",
          light: "#F0A92E",
          dark: "#A66E03",
        },
        success: "#1F8A70",
        danger: "#C23B3B",
        muted: "#6B7280",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(27,31,42,0.04), 0 8px 24px -8px rgba(27,31,42,0.10)",
        lift: "0 12px 32px -10px rgba(27,31,42,0.22)",
      },
      borderRadius: {
        card: "1rem",
      },
    },
  },
  plugins: [],
};
