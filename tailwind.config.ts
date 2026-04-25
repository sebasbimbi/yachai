import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design system principal (app dark)
        brand: {
          green: "#27F3A9",
          outline: "#30463C",
          gray: "#888888",
          subtle: "#555555",
          ink: "#000000",
          surface: "#0a0a0a",
          surface2: "#111111",
        },
        // Heredados — siguen vigentes para la ficha imprimible (SesionUnificada)
        ink: "#0f172a",
        paper: "#fafaf7",
        andino: {
          50: "#fef7ec",
          100: "#fde9c8",
          500: "#d97706",
          600: "#b45309",
          700: "#92400e",
        },
        ciclo: {
          iii: "#0ea5e9",
          iv: "#10b981",
          v:  "#8b5cf6",
        },
      },
      fontFamily: {
        display: ["'YDYoonche L'", "'YDYoonche M'", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        serif: ["ui-serif", "Georgia", "Cambria", "Times New Roman", "serif"],
      },
      boxShadow: {
        glow: "0px 6px 24px 6px rgba(39, 243, 169, 0.15)",
        glowStrong: "0px 6px 32px 8px rgba(39, 243, 169, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
