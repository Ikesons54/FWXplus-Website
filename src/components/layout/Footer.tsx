import Link from "next/link";
import { capabilityLinks, contactItem, legalLinks, navItems, site } from "@/config/site";
import { publishedVentures } from "@/content/ventures";
import { Logo } from "@/components/ui/Logo";
import { Container } from "./Container";

const linkClass = "rounded text-sm text-silver transition-colors hover:text-gold";
const headingClass = "mb-4 font-heading text-sm font-semibold text-white";

export function Footer() {
  return (
    <footer className="on-dark bg-deep-navy text-silver">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo tone="on-dark" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{site.description}</p>
          <p className="mt-4 font-heading text-sm font-semibold text-gold">{site.tagline}</p>
          <a href={`mailto:${site.email}`} className={`mt-4 inline-block ${linkClass}`}>
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className={headingClass}>Navigate</h2>
          <ul className="space-y-3">
            {[...navItems, contactItem].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Capabilities">
          <h2 className={headingClass}>Capabilities</h2>
          <ul className="space-y-3">
            {capabilityLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Ventures">
          <h2 className={headingClass}>Ventures</h2>
          <ul className="space-y-3">
            {publishedVentures.map((v) => (
              <li key={v.slug}>
                <Link href={`/ventures/${v.slug}`} className={linkClass}>{v.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
