import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        pastel: {
          blue: "#A8D8EA",
          mint: "#B8E6D5",
          peach: "#FFDAB9",
          lavender: "#D5C6E0",
          pink: "#FFB6C1",
          yellow: "#FFF4B3",
          sage: "#C5E1A5",
        },
      },
    },
  },
  plugins: [],
};
export default config;
