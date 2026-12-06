import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  {
    title: "Innovation & Research",
    text: "We explore problems, investigate opportunities and evaluate ideas through structured research and evidence-based thinking.",
    href: "/capabilities#innovation-research",
  },
  {
    title: "Digital Engineering",
    text: "We design and develop digital experiences, software applications and systems intended to solve practical problems.",
    href: "/capabilities#digital-engineering",
  },
  {
    title: "AI & Intelligent Systems",
    text: "We explore how artificial intelligence, automation and intelligent workflows can support more effective processes and decision-making.",
    href: "/capabilities#ai-intelligence",
  },
  {
    title: "Strategic Solutions",
    text: "We help structure complex requirements into clearer processes, technology approaches and implementation plans.",
    href: "/capabilities#strategic-solutions",
  },
] as const;

export function CapabilitiesOverview() {
  return (
    <section className="bg-light-grey py-20 sm:py-24" aria-labelledby="cap-heading">
      <Container>
        <Reveal>
        <SectionHeading id="cap-heading" eyebrow="WHAT WE DO" title="Capabilities built around solving problems.">
          <p>
            Different challenges require different approaches. FWXplus brings together complementary areas of work to investigate
            opportunities, design solutions and support implementation.
          </p>
        </SectionHeading>
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal as="li" key={item.href} delay={i * 100} className="flex flex-col border-t-2 border-gold bg-white p-6 transition-shadow duration-300 hover:shadow-lg">
              <h3 className="font-heading text-lg font-semibold text-navy">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal">{item.text}</p>
              <Link href={item.href} className="group mt-6 inline-flex items-center gap-2 rounded font-heading text-sm font-semibold text-navy">
                <span className="underline decoration-gold decoration-2 underline-offset-4">Explore {item.title}</span>
                <ArrowRight className="shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/capabilities" variant="secondary-light" arrow>Explore All Capabilities</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
