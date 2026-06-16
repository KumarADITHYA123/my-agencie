import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          orange: "#F4581A",
          "orange-light": "#FF7A40",
        },
        orange: {
          glow: "rgba(244,88,26,0.25)",
        },
        neutral: {
          900: "#0A0A0A",
          800: "#111111",
          700: "#1A0F0A",
        },
        warm: {
          parchment: "#F0EEEB",
        },
        text: {
          muted: "#6B7280",
        },
        border: {
          gray: "#E8E8E8",
        },
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        script: ["var(--font-dancing-script)", "cursive"],
      },
      borderRadius: {
        pill: "9999px",
        card: "20px",
        block: "32px",
      },
      boxShadow: {
        card: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        hover:
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        orange: "0 4px 14px 0 rgba(244, 88, 26, 0.39)",
        nav: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
