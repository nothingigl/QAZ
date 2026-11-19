import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F5F0E7",
          50: "#FAF7F2",
          100: "#F5F0E7",
          200: "#EBE3D7",
          300: "#DFD4C4",
        },
        espresso: {
          DEFAULT: "#29241E",
          light: "#3A332B",
          dark: "#1B1713",
          black: "#110E0B",
        },
        sand: {
          DEFAULT: "#D8C9B3",
          light: "#EBE3D7",
          dark: "#B8A58A",
        },
        gold: {
          DEFAULT: "#A78650",
          light: "#C5A876",
          dark: "#876939",
        },
      },
      fontFamily: {
        /* Strictly ONE font family across the entire site (Golos Text):
           full native Kazakh, Russian, English & Turkish support.
           Hierarchy is built purely through font weights (400–800). */
        display: ["var(--font-golos)", "system-ui", "sans-serif"],
        serif: ["var(--font-golos)", "system-ui", "sans-serif"],
        sans: ["var(--font-golos)", "system-ui", "sans-serif"],
        mono: ["var(--font-golos)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 20px 40px -15px rgba(27, 23, 19, 0.08)",
        "editorial-hover": "0 30px 60px -15px rgba(27, 23, 19, 0.16)",
        glow: "0 0 40px rgba(167, 134, 80, 0.2)",
      },
      letterSpacing: {
        widest: "0.18em",
        ultra: "0.26em",
      },
    },
  },
  plugins: [],
};

export default config;
