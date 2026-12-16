import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rl: {
          navy: "#0E2D5E",
          blue: "#12558B",
          purple: "#4A2A8A",
          deepPurple: "#2D1165",
          gold: "#F3B639",
          champagne: "#F7D481",
          slate: "#45495E",
          silver: "#E0E3E7",
          softWhite: "#F7F8FC",
        },
      },
    },
  },
  plugins: [],
};
export default config;
