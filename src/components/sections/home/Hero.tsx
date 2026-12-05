import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ImproveIcon, InnovationIcon, StrategyIcon, SystemsIcon } from "@/components/ui/Icons";

const principles = [
  { Icon: StrategyIcon, title: "Strategic Thinking", text: "Structured analysis before execution." },
  { Icon: InnovationIcon, title: "Innovation", text: "Exploring better approaches to complex challenges." },
  { Icon: SystemsIcon, title: "Intelligent Systems", text: "Building purposeful digital and AI-enabled solutions." },
  { Icon: ImproveIcon, title: "Continuous Improvement", text: "Learning, observing and improving over time." },
] as const;

export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-white" aria-labelledby="hero-heading">
      <Image
        src="/images/fwxplus-hero-architecture.svg"
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-[75%_center] lg:object-right"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-navy/70 lg:bg-gradient-to-r lg:from-navy lg:via-navy/70 lg:to-transparent" />

      <Container className="relative flex min-h-[620px] flex-col justify-center py-20 lg:min-h-[700px]">
        <div className="max-w-xl lg:max-w-[46%]">
          <p className="font-heading text-xs font-semibold tracking-[0.18em] text-gold">FRAMEWORKS X+ | INNOVATION</p>
          <h1 id="hero-heading" className="mt-5 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            Complexity into clarity. Ideas into reality.
          </h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-silver sm:text-lg">
            <p>We analyze challenges, structure intelligent solutions and execute ideas designed to create meaningful impact.</p>
            <p>Through research, digital engineering and strategic thinking, FWXplus works to turn complex problems into practical opportunities.</p>
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/capabilities" arrow>Explore What We Do</ButtonLink>
            <ButtonLink href="/method" variant="secondary-dark" arrow>Discover Our Method</ButtonLink>
          </div>
        </div>
      </Container>

      <Container className="relative pb-10">
        <ul className="grid gap-6 rounded-md border border-white/10 bg-deep-navy/70 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
              <div>
                <p className="font-heading text-sm font-semibold text-white">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-silver">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
