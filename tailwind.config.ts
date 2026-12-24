import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // GradRight brand purple scale
        brand: {
          50: "#f4f2ff",
          100: "#e8e3ff",
          200: "#cbc1fb",
          300: "#b29fff",
          400: "#8e6cf9",
          500: "#782bff",
          600: "#7028ef", // primary
          700: "#520ad0", // hover / pressed
          800: "#390094",
          900: "#280068",
        },
        page: "#faf9fd",
        card: "#ffffff",
        sunken: "#f7f7f9",
        tint: "#f4f2ff",
        ink: {
          DEFAULT: "#211a30",
          soft: "#3c3a53",
          muted: "#655e73",
          faint: "#8a8496",
        },
        line: "#ececf1",
        "line-strong": "#e4e4e9",
        // Dark navy sidebar + gradient accent
        night: {
          DEFAULT: "#131023",
          900: "#121022",
          end: "#32146c",
        },
        rating: "#ffd45a",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(18, 16, 34, 0.03)",
        float: "0 16px 48px 0 rgba(33, 26, 48, 0.06)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1rem", // 16px — GradRight card radius
        "3xl": "1.25rem", // 20px — hero/accent cards
      },
    },
  },
  plugins: [],
};

export default config;
