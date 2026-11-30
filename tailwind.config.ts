import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,md}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1B44",
        "deep-navy": "#07132F",
        gold: "#D4AF37",
        silver: "#E5E7EB",
        charcoal: "#172033",
        slate: "#64748B",
        "light-grey": "#F3F4F6",
        "border-grey": "#D1D5DB",
        ink: "#111827",
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "76rem" },
    },
  },
  plugins: [],
};

export default config;
