/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      // Design tokens: see design.md
      colors: {
        field: "#0F2620", // dark green field: header, page bands, footer
        "on-field": "#F2F4F1", // text on the field
        "on-field-2": "#DCE4DF", // secondary text on the field
        brass: "#D4AF62", // accent, on the field only
        "brass-deep": "#8C6A1F", // marks and step numbers on white
        "brass-text": "#7A5A17", // eyebrow text on white
        ink: "#0F2620",
        "ink-2": "#3D5249",
        muted: "#55675E",
        green: "#1D6B4C", // links, verified, the network lane
        rule: "#C9D3CE",
        panel: "#F1F4F2",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};
