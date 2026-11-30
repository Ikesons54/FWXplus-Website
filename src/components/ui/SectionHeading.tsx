import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
  dark = false,
  id,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  dark?: boolean;
  id?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`flex items-center gap-3 font-heading text-xs font-semibold tracking-[0.18em] ${dark ? "text-gold" : "text-navy"}`}>
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
        {eyebrow}
      </p>
      <h2 id={id} className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {children && (
        <div className={`mt-5 space-y-4 text-base leading-relaxed sm:text-lg ${dark ? "text-silver" : "text-charcoal"}`}>
          {children}
        </div>
      )}
    </div>
  );
}
