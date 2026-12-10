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
          {/* Animated FWX+ logo: letters wipe in, the gold swoosh and plus pop, then a soft shine passes. Still when motion is reduced. */}
          <Image
            src="/brand/fwxplus-mark-animated-dark.svg"
            alt=""
            aria-hidden="true"
            width={1360}
            height={360}
            priority
            unoptimized
            className="h-auto w-48 sm:w-60"
          />
          <p className="mt-6 animate-fade-up font-heading text-xs font-semibold tracking-[0.18em] text-gold">FRAMEWORKS X+ | INNOVATION</p>
          <h1 id="hero-heading" style={{ animationDelay: "120ms" }} className="mt-5 animate-fade-up text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            Complexity into clarity. Ideas into reality.
          </h1>
          <div style={{ animationDelay: "240ms" }} className="mt-6 animate-fade-up space-y-4 text-base leading-relaxed text-silver sm:text-lg">
            <p>We analyze challenges, structure intelligent solutions and execute ideas designed to create meaningful impact.</p>
            <p>Through research, digital engineering and strategic thinking, FWXplus works to turn complex problems into practical opportunities.</p>
          </div>
          <div style={{ animationDelay: "360ms" }} className="mt-9 flex animate-fade-up flex-wrap gap-4">
            <ButtonLink href="/capabilities" arrow>Explore What We Do</ButtonLink>
            <ButtonLink href="/method" variant="secondary-dark" arrow>Discover Our Method</ButtonLink>
          </div>
        </div>
      </Container>

      <Container className="relative pb-10">
        <ul className="grid gap-2 rounded-md border border-white/10 bg-deep-navy/70 p-3 backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ Icon, title, text }, i) => (
            <li
              key={title}
              style={{ animationDelay: `${520 + i * 140}ms` }}
              className="group relative flex animate-fade-up gap-4 overflow-hidden rounded p-3 transition-colors duration-300 hover:bg-white/5"
            >
              <span
                aria-hidden="true"
                style={{ animationDelay: `${720 + i * 140}ms` }}
                className="absolute inset-x-3 top-0 h-px origin-left animate-line-grow bg-gradient-to-r from-gold to-transparent"
              />
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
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
