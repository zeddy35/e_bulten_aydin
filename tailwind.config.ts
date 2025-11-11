import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#0F172A",
        soft: "#F6F7FB",
        accent: "#00E5A8"
      },
      container: { center: true, padding: "1rem" }
    },
  },
  plugins: [],
} satisfies Config;
