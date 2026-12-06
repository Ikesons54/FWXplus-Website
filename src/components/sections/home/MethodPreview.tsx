import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stages = [
  { n: "01", title: "Analyze", text: "Understand the problem, investigate the context, evaluate evidence and identify meaningful opportunities." },
  { n: "02", title: "Structure", text: "Organize findings into clear frameworks, strategies, systems and practical plans." },
  { n: "03", title: "Execute", text: "Translate structured thinking into implementation, products, services and measurable progress." },
] as const;

export function MethodPreview() {
  return (
    <section className="on-dark bg-navy py-20 text-white sm:py-24" aria-labelledby="method-heading">
      <Container>
        <Reveal>
          <SectionHeading id="method-heading" dark eyebrow="HOW WE THINK" title="Three stages. One structured approach." />
        </Reveal>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 md:grid-cols-3">
          {stages.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 150} className="bg-deep-navy p-8">
              <p className="font-heading text-sm font-semibold text-gold">{s.n}</p>
              <h3 className="mt-3 font-heading text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-silver">
          We do not treat execution as an isolated activity. It begins with understanding what should be built, why it matters and how
          success can be evaluated.
        </p>
        <div className="mt-8">
          <ButtonLink href="/method" arrow>Explore Our Method</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
