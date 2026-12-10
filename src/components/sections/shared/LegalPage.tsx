import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/shared/PageHero";

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  /** ISO date, e.g. "2026-12-06" */
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title}>
        <p>{intro}</p>
        <p className="text-sm">
          Last updated: <time dateTime={updated}>{dateFormat.format(new Date(updated))}</time>
        </p>
      </PageHero>

      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <ol className="sticky top-24 space-y-3 border-l border-border-grey pl-5 text-sm">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#section-${i + 1}`} className="rounded text-charcoal hover:text-navy hover:underline">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-3xl space-y-10">
            {sections.map((s, i) => (
              <section key={s.heading} id={`section-${i + 1}`} aria-labelledby={`section-${i + 1}-heading`} className="scroll-mt-24">
                <h2 id={`section-${i + 1}-heading`} className="font-heading text-xl font-semibold text-navy">
                  {i + 1}. {s.heading}
                </h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-charcoal [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-2 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
