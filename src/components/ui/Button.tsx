import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

type Variant = "primary" | "secondary-dark" | "secondary-light";

const styles: Record<Variant, string> = {
  primary: "bg-gold text-navy hover:bg-[#e0bd4d]",
  "secondary-dark": "border border-white/30 text-white hover:border-gold hover:text-gold",
  "secondary-light": "border border-navy text-navy hover:bg-navy hover:text-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 font-heading text-sm font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight className="transition-transform group-hover:translate-x-0.5" />}
    </Link>
  );
}
