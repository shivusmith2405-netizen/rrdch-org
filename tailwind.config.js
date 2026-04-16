/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "surface-variant": "#e6e2d7",
              "on-tertiary-container": "#00c5aa",
              "on-secondary-fixed-variant": "#454744",
              "on-secondary": "#ffffff",
              "primary-fixed-dim": "#ffb3b2",
              "surface-bright": "#fdf9ee",
              "surface-container-highest": "#e6e2d7",
              "on-error": "#ffffff",
              "secondary-fixed-dim": "#c6c7c2",
              "on-background": "#1c1c15",
              "surface-container": "#f2eee2",
              "inverse-primary": "#ffb3b2",
              "on-primary-fixed": "#410009",
              "on-error-container": "#93000a",
              "tertiary-container": "#004c40",
              "tertiary-fixed-dim": "#00dfc1",
              "on-secondary-container": "#62635f",
              "secondary-fixed": "#e3e3de",
              "on-tertiary": "#ffffff",
              "tertiary-fixed": "#26fedc",
              "secondary-container": "#e0e0db",
              "primary-fixed": "#ffdad9",
              "error": "#ba1a1a",
              "on-primary": "#ffffff",
              "on-tertiary-fixed": "#00201a",
              "on-surface-variant": "#5a403c",
              "inverse-surface": "#323129",
              "on-primary-fixed-variant": "#8d1324",
              "surface-container-low": "#f8f3e8",
              "on-primary-container": "#ff8f90",
              "surface": "#fdf9ee",
              "on-secondary-fixed": "#1a1c19",
              "primary": "#600012",
              "surface-container-lowest": "#ffffff",
              "error-container": "#ffdad6",
              "secondary": "#5d5f5b",
              "surface-dim": "#dedacf",
              "on-surface": "#1c1c15",
              "on-tertiary-fixed-variant": "#005144",
              "tertiary": "#00332b",
              "surface-tint": "#ae2e39",
              "surface-container-high": "#ece8dd",
              "primary-container": "#860d20",
              "outline": "#8e706b",
              "background": "#fdf9ee",
              "outline-variant": "#e3beb8",
              "inverse-on-surface": "#f5f0e5"
      },
      "borderRadius": {
              "DEFAULT": "1rem",
              "lg": "2rem",
              "xl": "3rem",
              "full": "9999px"
      },
      "fontFamily": {
              "headline": ["Newsreader", "serif"],
              "body": ["Manrope", "sans-serif"],
              "label": ["Space Grotesk", "monospace"]
      }
    },
  },
  plugins: [],
}

