import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VentureCard } from "@/components/sections/shared/VentureCard";
import { publishedVentures } from "@/content/ventures";

export function FeaturedVentures() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="ventures-heading">
      <Container>
        <Reveal>
        <SectionHeading id="ventures-heading" eyebrow="WHAT WE ARE BUILDING" title="Ideas taking shape.">
          <p>Innovation becomes meaningful when ideas are explored, developed and tested against real needs.</p>
          <p>
            Our ventures and product initiatives represent different opportunities to apply structured thinking and technology to
            practical challenges.
          </p>
        </SectionHeading>
        </Reveal>
        <Reveal delay={100}>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {publishedVentures.map((v) => (
            <VentureCard key={v.slug} venture={v} />
          ))}
        </ul>
        </Reveal>
        <div className="mt-10">
          <ButtonLink href="/ventures" variant="secondary-light" arrow>Explore Our Ventures</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
