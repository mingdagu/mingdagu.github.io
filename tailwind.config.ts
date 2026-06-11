import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm ivory page background
        ivory: "#FAF9F6",
        // Slightly deeper neutral for alternating sections
        mist: "#F1EFEA",
        // Primary text: deep charcoal navy
        ink: "#1C2533",
        // Secondary headings / accents: deep navy
        navy: "#16243D",
        // Muted body text
        slate: "#4A5568",
        // Low-saturation gold accent
        gold: {
          DEFAULT: "#A8853B",
          soft: "#C9B17C",
          faint: "#EFE8D8",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      letterSpacing: {
        caps: "0.18em",
      },
    },
  },
  plugins: [],
};

export default config;
