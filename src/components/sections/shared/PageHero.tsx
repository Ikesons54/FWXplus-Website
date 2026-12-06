import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-white" aria-labelledby="page-heading">
      <div aria-hidden="true" className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-deep-navy to-transparent" />
      <Container className="relative py-20 sm:py-28">
        <p className="flex items-center gap-3 font-heading text-xs font-semibold tracking-[0.18em] text-gold">
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          {eyebrow}
        </p>
        <h1 id="page-heading" className="mt-5 max-w-4xl text-4xl font-bold leading-[1.1] sm:text-5xl">
          {title}
        </h1>
        {children && <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-silver sm:text-lg">{children}</div>}
      </Container>
    </section>
  );
}
