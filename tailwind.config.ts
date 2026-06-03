import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // "polluted blacks" — never pure #000, lifted, slightly green-tinted
        ink: "#0a0d0c",
        "ink-2": "#101413",
        "ink-3": "#171c1b",
        line: "#26302d",
        // bone white — never pure #fff (project iron rule)
        bone: "#ece7dc",
        "bone-dim": "#b6b3a8",
        mute: "#6f756e",
        // warm sodium street light
        sodium: "#e8a87c",
        "sodium-hot": "#f0b98e",
        // green-tinted fluorescent — the cool counter-accent
        fluo: "#86b29a",
        "fluo-dim": "#5c7a6b",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Noto Serif TC", "serif"],
        sans: ["var(--font-sans)", "Noto Sans TC", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        wider2: "0.18em",
        wider3: "0.32em",
      },
      maxWidth: {
        prose2: "68ch",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "92%": { opacity: "1" },
          "93%": { opacity: "0.72" },
          "94%": { opacity: "1" },
          "97%": { opacity: "0.85" },
          "98%": { opacity: "1" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        flicker: "flicker 6s linear infinite",
        breathe: "breathe 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
