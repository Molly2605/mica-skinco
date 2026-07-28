import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#F7D8E1",
        petal: "#F2C7D3",
        rose: "#C98BA2",
        mauve: "#8A6A73",
        ink: "#3B3B3B",
        cream: "#FFF8FA",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(138, 106, 115, 0.12)",
        float: "0 28px 70px rgba(138, 106, 115, 0.18)",
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
    },
  },
  plugins: [],
};

export default config;
