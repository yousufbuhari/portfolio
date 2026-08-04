/** @type {import('tailwindcss').Config} */
module.exports = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "'Geist'",
          "'Inter'",
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "Oxygen",
          "Ubuntu",
          "Cantarell",
          "'Fira Sans'",
          "'Droid Sans'",
          "'Helvetica Neue'",
          "sans-serif"
        ],
        mono: [
          "'Geist Mono'",
          "'JetBrains Mono'",
          "ui-monospace",
          "SFMono-Regular",
          "Roboto Mono",
          "Menlo",
          "Monaco",
          "Liberation Mono",
          "'Courier New'",
          "monospace"
        ],
      },
      colors: {
        /* Light theme default colors */
        bg:          "#f8fafc",
        "bg-card":   "#ffffff",
        surface:     "#f1f5f9",
        border:      "#e2e8f0",
        "border-mid":"#cbd5e1",
        "text-primary":  "#0f172a",
        "text-secondary":"#334155",
        "text-muted":    "#64748b",
        accent:          "#7c3aed",
        "accent-hover":  "#6d28d9",
        "accent-light":  "#f5f3ff",
        "accent-muted":  "#ede9fe",
        "nav-active-bg": "#e2e8f0",

        /* Dark theme colors */
        "dark-bg":          "#09090b",
        "dark-card":        "#18181b",
        "dark-surface":     "#121215",
        "dark-border":      "#27272a",
        "dark-border-mid":  "#3f3f46",
        "dark-text-primary":"#f4f4f5",
        "dark-text-secondary":"#a1a1aa",
        "dark-text-muted":  "#71717a",
        "dark-nav-active":  "#27272a",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "dark-card": "0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.2)",
      },
      screens: {
        xs: "480px",
      },
      keyframes: {
        'subtle-fade': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'subtle-fade': 'subtle-fade 0.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};
