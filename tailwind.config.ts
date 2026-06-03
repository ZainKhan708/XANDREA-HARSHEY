import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        xandrea: {
          navy: "#071629",
          navySoft: "#0f2742",
          gold: "#c9a45d",
          goldLight: "#ecd8a8",
          ivory: "#f8f3ea",
        },
      },
      boxShadow: {
        "xh-chat": "0 24px 70px rgba(4, 12, 24, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
