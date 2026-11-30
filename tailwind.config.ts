import type { Config } from "tailwindcss";

// Colors are OKLCH channel triplets defined in globals.css (light + .dark)
const c = (v: string) => `oklch(var(--${v}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: c("bg"),
        surface: c("surface"),
        ink: c("ink"),
        muted: c("muted"),
        line: c("line"),
        accent: c("accent"),
        "accent-ink": c("accent-ink"),
        "accent-text": c("accent-text"),
        glow: c("glow"),
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
        // JetBrains Mono has no Thai glyphs: fall back to the body font for Thai dates
        mono: ["var(--font-mono)", "var(--font-body)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "75rem",
      },
      transitionTimingFunction: {
        "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      zIndex: {
        sticky: "20",
        overlay: "30",
      },
    },
  },
  plugins: [],
} satisfies Config;
