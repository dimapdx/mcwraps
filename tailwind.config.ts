import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07090c",
        graphite: "#11151b",
        steel: "#aeb7c3",
        platinum: "#eef2f4",
        signal: "#67e8f9",
        ember: "#d8a85f"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-manrope)", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 45px rgba(103, 232, 249, 0.16)",
        premium: "0 24px 80px rgba(0, 0, 0, 0.38)"
      }
    }
  },
  plugins: []
};

export default config;
