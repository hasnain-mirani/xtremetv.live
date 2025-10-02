// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
// tailwind.config.ts
content: [
  "./app/**/*.{js,ts,jsx,tsx}",
  "./pages/**/*.{js,ts,jsx,tsx}",
  "./components/**/*.{js,ts,jsx,tsx}",
  "./src/**/*.{js,ts,jsx,tsx}",
  "./styles/**/*.{css}",   // ✅ keep this
],

  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "hsl(var(--bg))",
          elevated: "hsl(var(--bg-elevated))",
          soft: "hsl(var(--bg-soft))",
        },
        text: {
          DEFAULT: "hsl(var(--text))",
          dim: "hsl(var(--text-dim))",
          mute: "hsl(var(--text-mute))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        ring: "hsl(var(--ring))",
        border: "hsl(var(--border))",
        card: "hsl(var(--card))",
      },
      boxShadow: {
        glow: "0 0 60px rgba(124, 58, 237, .35), 0 0 120px rgba(6, 182, 212, .25)",
        "glow-soft": "0 0 24px rgba(124, 58, 237, .25)",
      },
      backdropBlur: { xs: "2px" },
    },
  },
  plugins: [],
};

export default config;
