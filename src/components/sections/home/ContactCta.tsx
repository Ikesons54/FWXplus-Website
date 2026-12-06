import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCta() {
  return (
    <section className="on-dark bg-deep-navy py-20 text-white sm:py-24" aria-labelledby="cta-heading">
      <Container>
        <Reveal>
        <div className="mx-auto max-w-4xl text-center">
        <h2 id="cta-heading" className="text-3xl font-bold sm:text-4xl">Have a challenge worth solving?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
          Whether you are exploring an idea, developing a product or looking for a technology partner, start a conversation with FWXplus.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact" arrow>Start a Conversation</ButtonLink>
          <ButtonLink href="/capabilities" variant="secondary-dark" arrow>Explore Our Capabilities</ButtonLink>
        </div>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
