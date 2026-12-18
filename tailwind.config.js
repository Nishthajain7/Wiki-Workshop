/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        codex: {
          base: "var(--color-base)",
          subtle: "var(--color-subtle)",
          progressive: "var(--color-progressive)",
          destructive: "var(--color-destructive)",
          background: "var(--background-color-base)",
          "background-interactive": "var(--background-color-interactive)",
          "background-interactive-subtle": "var(--background-color-interactive-subtle)",
          "background-progressive": "var(--background-color-progressive)",
          "background-progressive-subtle": "var(--background-color-progressive-subtle)",
          "background-destructive": "var(--background-color-destructive)",
          "background-destructive-subtle": "var(--background-color-destructive-subtle)",
          border: "var(--border-color-base)",
        },
      },
      fontFamily: {
        codex: ["var(--font-family-base)"],
        "codex-serif": ["var(--font-family-serif)"],
        "codex-mono": ["var(--font-family-monospace)"],
      },
      fontSize: {
        "cdx-xs": ["var(--font-size-x-small)", "var(--line-height-small)"],
        "cdx-sm": ["var(--font-size-small)", "var(--line-height-medium)"],
        "cdx-base": ["var(--font-size-medium)", "var(--line-height-medium)"],
        "cdx-lg": ["var(--font-size-large)", "var(--line-height-large)"],
        "cdx-xl": ["var(--font-size-x-large)", "var(--line-height-x-large)"],
      },
      fontWeight: {
        "codex-normal": "var(--font-weight-normal)",
        "codex-semibold": "var(--font-weight-semi-bold)",
        "codex-bold": "var(--font-weight-bold)",
      },
      spacing: {
        "cdx-25": "var(--spacing-25)",
        "cdx-50": "var(--spacing-50)",
        "cdx-75": "var(--spacing-75)",
        "cdx-100": "var(--spacing-100)",
        "cdx-125": "var(--spacing-125)",
        "cdx-150": "var(--spacing-150)",
        "cdx-200": "var(--spacing-200)",
        "cdx-250": "var(--spacing-250)",
      },
      borderWidth: {
        cdx: "var(--border-width-base)",
        "cdx-thick": "var(--border-width-thick)",
      },
      boxShadow: {
        "codex-small": "var(--box-shadow-small)",
        "codex-medium": "var(--box-shadow-medium)",
        "codex-large": "var(--box-shadow-large)",
      },
    },
  },
  plugins: [],
};
