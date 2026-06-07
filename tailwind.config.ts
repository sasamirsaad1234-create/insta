import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-cairo)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#fff1f7",
          100: "#ffe2ef",
          200: "#ffc8df",
          300: "#ff97c0",
          400: "#ff5a98",
          500: "#ff2d75",
          600: "#e6115d",
          700: "#c0084d",
          800: "#9c0a43",
          900: "#7e0d3d",
        },
        accent: {
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg,#ff2d75 0%,#8b5cf6 100%)",
        "gradient-soft": "linear-gradient(135deg,#ffe2ef 0%,#ddd6fe 100%)",
        "gradient-dark": "linear-gradient(135deg,#1a0a1a 0%,#0a0a1a 100%)",
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(255, 45, 117, 0.5)",
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
