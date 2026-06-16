import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A1A2F",
        navy: "#102A4C",
        steel: "#2D4D74",
        mist: "#E3E9F1",
        paper: "#F5F8FC",
        cargo: "#F2A33A",
        "cargo-deep": "#D9842A",
        stamp: "#C8473A",
      },
      opacity: {
        8: "0.08",
        15: "0.15",
      },
      fontFamily: {
        sans: ["var(--font-bvp)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1180px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,26,47,0.06), 0 8px 24px -12px rgba(10,26,47,0.18)",
        lift: "0 18px 50px -20px rgba(10,26,47,0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
