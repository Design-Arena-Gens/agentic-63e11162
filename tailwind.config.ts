import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: "#121212",
        textPrimary: "#EDEDED",
        textSecondary: "#888888",
        accentGlow: "#00D1FF",
        accentSecondary: "#FFFFFF"
      },
      fontFamily: {
        display: ["var(--font-playfair)"],
        body: ["var(--font-inter)"],
        code: ["var(--font-jetbrains)"]
      },
      boxShadow: {
        glow: "0 0 45px rgba(0, 209, 255, 0.35)"
      },
      backgroundImage: {
        "grid-noise":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
