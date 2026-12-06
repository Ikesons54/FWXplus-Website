import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const principles = [
  { title: "Understand before building", text: "We place problem understanding and research before solution selection." },
  { title: "Structure before complexity", text: "We aim to organize requirements and decisions into clear, manageable systems." },
  { title: "Technology with purpose", text: "We focus on practical applications rather than adopting technology simply because it is popular." },
  { title: "Learn through execution", text: "Implementation should generate feedback, reveal opportunities and support continuous improvement." },
] as const;

export function WhyFwxplus() {
  return (
    <section className="bg-light-grey py-20 sm:py-24" aria-labelledby="why-heading">
      <Container>
        <Reveal>
        <SectionHeading id="why-heading" eyebrow="OUR PERSPECTIVE" title="Better solutions begin with better thinking.">
          <p>Technology alone does not solve every problem. The quality of the thinking, structure and execution behind it matters.</p>
        </SectionHeading>
        </Reveal>
        <ol className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100} className="flex gap-5 border-t border-border-grey pt-6">
              <span className="font-heading text-sm font-semibold text-navy">0{i + 1}</span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
