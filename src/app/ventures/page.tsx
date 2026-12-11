import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { VentureCard } from "@/components/sections/shared/VentureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { publishedVentures } from "@/content/ventures";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Ventures",
  description: "Products and initiatives developed by FWXplus, with their current status.",
  path: "/ventures",
});

export default function VenturesPage() {
  return (
    <>
      <PageHero eyebrow="VENTURES & PRODUCTS" title="Exploring ideas. Developing useful systems.">
        <p>
          Our venture portfolio reflects an interest in identifying practical problems and exploring how structured thinking and
          technology can help address them.
        </p>
        <p>Each initiative has its own purpose, audience, development journey and identity.</p>
      </PageHero>

      <section className="bg-light-grey py-20 sm:py-24" aria-labelledby="portfolio-heading">
        <Container>
          <SectionHeading id="portfolio-heading" eyebrow="OUR PORTFOLIO" title="Different challenges. Different opportunities.">
            <p>
              From education and student communities to church administration, productivity and Scripture study, our product interests
              span different areas.
            </p>
            <p>
              We approach each opportunity by examining the problem, understanding the people affected and exploring the right solution.
            </p>
          </SectionHeading>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedVentures.map((v, i) => (
              <VentureCard key={v.slug} venture={v} index={i} />
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title="Have an idea worth developing?"
        body="We are interested in opportunities where research, technology and structured execution can create practical value."
        cta="Discuss an Opportunity"
      />
    </>
  );
}
