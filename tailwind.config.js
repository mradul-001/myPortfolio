/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["aktiv-grotesk", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ['"Schibsted Grotesk"', "aktiv-grotesk", "ui-sans-serif", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        // Dark surfaces (hero, nav, mockups, closing)
        night: "#111413",
        panel: "#1f1e1c",
        panel2: "#2a2825",
        line: "rgba(255,255,255,0.08)",
        snow: "#f6f5f0",
        mist: "#c0c1bb",
        // Light body
        paper: "#efede6",
        card: "#f7f6f1",
        ink: "#171a17",
        muted: "#4d5049",
        faint: "#6a6c65",
        rule: "#d6d2c6",
        // Accent
        accent: "#f49a5b",
        accentdeep: "#a5481d",
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
};
