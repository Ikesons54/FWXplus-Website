import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Intro() {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="intro-heading">
      <Container>
        <Reveal>
        <SectionHeading id="intro-heading" eyebrow="WHO WE ARE" title="Innovation needs more than ideas. It needs structure.">
          <p>
            At FWXplus, we believe meaningful innovation begins with understanding the problem. Ideas become valuable when they are
            examined, organized and translated into solutions that can operate in the real world.
          </p>
          <p>
            We bring together research, structured thinking and technology to explore opportunities, develop products and address
            practical challenges.
          </p>
          <p>Our approach is built around three principles: Analyze. Structure. Execute.</p>
        </SectionHeading>
        <div className="mt-9">
          <ButtonLink href="/about" variant="secondary-light" arrow>Discover FWXplus</ButtonLink>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
