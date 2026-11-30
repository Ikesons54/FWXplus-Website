"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contactItem, navItems, site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "./Container";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="on-dark sticky top-0 z-50 border-b border-white/10 bg-deep-navy/95 text-white backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label={`${site.brand} home`} className="flex items-center rounded">
          <Image src="/brand/fwxplus-mark-dark.svg" alt={`${site.brand} logo`} width={121} height={32} priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={`rounded px-3 py-2 font-heading text-sm font-medium transition-colors hover:text-gold ${
                isActive(pathname, item.href) ? "text-gold" : "text-silver"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink href={contactItem.href} className="ml-3">
            {contactItem.label}
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-white/30 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
          </svg>
        </button>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/10 lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={`rounded px-3 py-3 font-heading text-base font-medium ${
                  isActive(pathname, item.href) ? "text-gold" : "text-silver"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href={contactItem.href} className="mt-2">
              {contactItem.label}
            </ButtonLink>
          </Container>
        </nav>
      )}
    </header>
  );
}
