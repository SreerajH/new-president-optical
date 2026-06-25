import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1C1B1A",
        marigold: "#F4A11C",
        "marigold-deep": "#D6850A",
        "marigold-soft": "#FDEFD2",
        paper: "#FBFAF7",
        stone: "#EEEAE2",
        slate: "#5A554E",
        line: "#E4DFD5",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(28,27,26,0.04), 0 14px 32px -20px rgba(28,27,26,0.25)",
        lift: "0 2px 0 0 rgba(244,161,28,0.25), 0 22px 50px -24px rgba(28,27,26,0.35)",
        nav: "0 1px 0 0 rgba(28,27,26,0.06), 0 10px 24px -18px rgba(28,27,26,0.2)",
      },
      keyframes: {
        sweep: {
          "0%": { strokeDashoffset: "var(--len, 440)" },
          "100%": { strokeDashoffset: "0" },
        },
        snapin: {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        tickpulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        sweep: "sweep 1.1s cubic-bezier(0.6,0.05,0.2,1) forwards",
        snapin: "snapin 0.45s cubic-bezier(0.2,0.8,0.2,1) forwards",
        rise: "rise 0.55s ease-out forwards",
        marquee: "marquee 32s linear infinite",
        tickpulse: "tickpulse 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
