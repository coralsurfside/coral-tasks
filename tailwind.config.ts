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
        seafoam: {
          DEFAULT: "#70d6b8",
          50: "#f0fdf9",
          100: "#ccfbeb",
          200: "#9af5d8",
          300: "#70d6b8",
          400: "#35c49e",
          500: "#1ca986",
          600: "#13886d",
          700: "#146d59",
          800: "#155649",
          900: "#15473d",
        },
      },
    },
  },
  plugins: [],
};
export default config;
