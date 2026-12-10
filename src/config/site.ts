export const site = {
  name: "Frameworks x+",
  brand: "FWXplus",
  mark: "FWX+",
  tagline: "Analyze. Structure. Execute.",
  description:
    "FWXplus is an innovation company focused on research, digital engineering, intelligent systems and the development of practical solutions.",
  // Your custom domain once set (NEXT_PUBLIC_SITE_URL), otherwise Vercel's production address.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  email: "fwxplus@gmail.com",
} as const;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Ventures", href: "/ventures" },
  { label: "Our Method", href: "/method" },
  { label: "Insights", href: "/insights" },
] as const;

export const contactItem = { label: "Contact", href: "/contact" } as const;

export const capabilityLinks = [
  { label: "Innovation and Research", href: "/capabilities#innovation-research" },
  { label: "Digital Engineering", href: "/capabilities#digital-engineering" },
  { label: "AI and Intelligence", href: "/capabilities#ai-intelligence" },
  { label: "Strategic Solutions", href: "/capabilities#strategic-solutions" },
] as const;

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
] as const;
