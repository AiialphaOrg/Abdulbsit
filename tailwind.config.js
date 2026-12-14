/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#121212",
        surface: "#0c0c0c",
        "surface-card": "#141414",
        "surface-hover": "#1c1c1c",
        border: "rgba(255, 255, 255, 0.12)",
        "border-subtle": "rgba(255, 255, 255, 0.06)",
        muted: "#888888",
        yellowSticky: "#fef08a",
        yellowText: "#713f12"
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"PP Neue York Condensed Extrabold"', 'sans-serif'],
        handwritten: ['"Caveat"', '"Reenie Beanie"', 'cursive'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      lineHeight: {
        'tightest': '0.82',
        'display': '0.85',
      },
      letterSpacing: {
        'tightest': '-0.04em',
      }
    },
  },
  plugins: [],
}

