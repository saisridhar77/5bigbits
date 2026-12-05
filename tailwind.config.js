/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0e0d0b", paper: "#f2ecdf", ink: "#0e0d0b",
        lime: "#d4ff3a", coral: "#ff5a36", sky: "#7cc4ff", mut: "#8d887c",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        up: { to: { transform: "none" } },
        mq: { to: { transform: "translateX(-50%)" } },
        grain: {
          "0%,100%": { transform: "translate(0,0)" },
          "20%": { transform: "translate(-3%,2%)" }, "40%": { transform: "translate(2%,-3%)" },
          "60%": { transform: "translate(-2%,-2%)" }, "80%": { transform: "translate(3%,3%)" },
        },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
      },
      animation: {
        up: "up 1.1s cubic-bezier(.2,.8,.2,1) forwards",
        mq: "mq 28s linear infinite",
        grain: "grain 1s steps(6) infinite",
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
