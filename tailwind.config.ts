import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        neon: {
          pink: "#FF5DA2",
          blue: "#4AD5FF",
          green: "#5DFF6A",
          yellow: "#FFE066",
          purple: "#B38BFF",
        },
      },
      backgroundImage: {
        "radial-mask": "radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 65%)",
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 93, 162, 0.65)",
      },
    },
  },
  plugins: [animate],
};

export default config;
