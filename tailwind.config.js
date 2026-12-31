/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./frontend/src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "var(--ink-900)",
          800: "var(--ink-800)",
        },
        line: "var(--line)",
        paper: {
          DEFAULT: "var(--paper)",
          dim: "var(--paper-dim)",
        },
        signal: "var(--signal)",
        warm: "var(--warm)",
        danger: "var(--danger)",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"Source Sans 3"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1100px",
        reading: "680px",
        body: "62ch",
      },
      borderRadius: {
        tag: "999px",
        button: "10px",
        card: "16px",
        field: "10px",
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        small: "150ms",
        card: "250ms",
        panel: "400ms",
      },
      boxShadow: {
        panel: "0 12px 40px rgba(0, 0, 0, 0.4)",
      },
    },
  },
  plugins: [],
}
