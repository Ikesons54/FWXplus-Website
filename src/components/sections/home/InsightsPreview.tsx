import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function InsightsPreview() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="insights-heading">
      <Container>
        <Reveal>
        <SectionHeading id="insights-heading" eyebrow="THINKING & PERSPECTIVES" title="Ideas worth examining.">
          <p>
            Explore perspectives on innovation, technology, product development, artificial intelligence and the systems shaping how
            people and organizations operate.
          </p>
        </SectionHeading>
        <p className="mt-8 rounded-md border border-border-grey bg-light-grey p-6 text-sm leading-relaxed text-charcoal">
          Our insights library is being prepared. New perspectives and research will appear here as they become available.
        </p>
        <div className="mt-8">
          <ButtonLink href="/insights" variant="secondary-light" arrow>Explore Insights</ButtonLink>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
