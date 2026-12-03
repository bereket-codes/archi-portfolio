import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Channel triplets live in src/index.css, so portfolio themes and the
        // platform palette can retint every shade and opacity of the same
        // utility (hover:text-clay, border-clay/40, bg-paper/95).
        paper: "rgb(var(--paper-rgb) / <alpha-value>)",
        surface: "rgb(var(--surface-rgb) / <alpha-value>)",
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        stone: "rgb(var(--stone-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        clay: "rgb(var(--clay-rgb) / <alpha-value>)",
        "clay-deep": "rgb(var(--clay-deep-rgb) / <alpha-value>)",
        "clay-ink": "rgb(var(--clay-ink-rgb) / <alpha-value>)",
        "ink-soft": "rgb(var(--ink-soft-rgb) / <alpha-value>)",
        // Portfolio layout tokens — set inline from the saved theme config.
        pf: {
          bg: "rgb(var(--pf-bg-rgb) / <alpha-value>)",
          surface: "rgb(var(--pf-surface-rgb) / <alpha-value>)",
          text: "rgb(var(--pf-text-rgb) / <alpha-value>)",
          muted: "rgb(var(--pf-muted-rgb) / <alpha-value>)",
          line: "rgb(var(--pf-line-rgb) / <alpha-value>)",
          accent: "rgb(var(--pf-accent-rgb) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        editorial: ['"Playfair Display"', "Georgia", "serif"],
        instrument: ['"Instrument Serif"', "Georgia", "serif"],
        grotesk: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        wider2: "0.18em",
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 7vw, 6.5rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(2.25rem, 4.6vw, 4rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        "display-md": ["clamp(1.85rem, 3vw, 2.75rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
      },
      maxWidth: {
        shell: "1440px",
      },
      transitionTimingFunction: {
        architectural: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.98)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 1.6s infinite",
        "scale-in": "scale-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;
