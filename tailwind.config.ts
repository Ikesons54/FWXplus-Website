import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,md}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1B44",
        "deep-navy": "#07132F",
        gold: "#D4AF37",
        // Deeper gold for small text on white/light backgrounds (brand gold is 2.1:1 there, this is 5.3:1).
        "gold-deep": "#86670F",
        silver: "#E5E7EB",
        charcoal: "#172033",
        slate: "#566375",
        "light-grey": "#F3F4F6",
        "border-grey": "#D1D5DB",
        ink: "#111827",
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "76rem" },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "line-grow": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "line-grow": "line-grow 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
