import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Method",
  description: "How FWXplus works: Analyze, Structure, Execute, then observe and improve.",
  path: "/method",
});

const stages = [
  {
    n: "01",
    name: "Analyze",
    heading: "Understand before deciding.",
    body: [
      "Before selecting a solution, we investigate the challenge.",
      "We examine the context, identify the people affected, evaluate available information and distinguish symptoms from underlying problems.",
      "The objective is to understand what is happening, why it matters and what opportunities exist.",
    ],
    activities: [
      "Understand the challenge",
      "Examine the current situation",
      "Identify underlying problems",
      "Gather relevant information",
      "Evaluate evidence",
      "Explore possible opportunities",
      "Define what success could mean",
    ],
    output: "A clearer understanding of the problem, requirements and opportunities.",
  },
  {
    n: "02",
    name: "Structure",
    heading: "Turn understanding into direction.",
    body: [
      "Once the problem is better understood, information and ideas need to be organized.",
      "We structure findings into clear requirements, frameworks, strategies and implementation approaches.",
      "The objective is to create a practical direction rather than move forward with assumptions.",
    ],
    activities: [
      "Organize findings",
      "Define requirements",
      "Explore possible solutions",
      "Evaluate constraints and trade-offs",
      "Establish priorities",
      "Define architecture or process",
      "Develop an implementation plan",
    ],
    output: "A structured solution direction with clear requirements and priorities.",
  },
  {
    n: "03",
    name: "Execute",
    heading: "Move from plans to practical outcomes.",
    body: [
      "Structured thinking becomes valuable when it supports real implementation.",
      "Execution involves translating plans into products, services, systems or improvements, then evaluating what happens in practice.",
      "The objective is not merely to finish a task. It is to learn from implementation and improve the result.",
    ],
    activities: [
      "Develop and implement",
      "Test functionality",
      "Evaluate results",
      "Gather feedback",
      "Identify improvements",
      "Refine the solution",
      "Measure progress where appropriate",
    ],
    output: "An implemented solution, documented results and opportunities for improvement.",
  },
] as const;

const loop = ["Analyze", "Structure", "Execute", "Observe", "Improve"] as const;

export default function MethodPage() {
  return (
    <>
      <PageHero eyebrow="OUR METHOD" title="Think clearly. Structure deliberately. Execute purposefully.">
        <p>A good solution does not begin with choosing a tool. It begins with understanding what needs to change.</p>
        <p>Our approach organizes the journey from problem understanding to practical execution.</p>
      </PageHero>

      {stages.map((s, i) => (
        <section
          key={s.n}
          aria-labelledby={`stage-${s.n}`}
          className={`py-20 sm:py-24 ${i % 2 === 0 ? "bg-white" : "bg-light-grey"}`}
        >
          <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="font-heading text-sm font-semibold tracking-[0.18em] text-gold-deep">
                STAGE {s.n} · {s.name.toUpperCase()}
              </p>
              <h2 id={`stage-${s.n}`} className="mt-3 text-3xl font-bold text-navy sm:text-4xl">{s.heading}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal sm:text-lg">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-heading text-xs font-semibold tracking-[0.18em] text-slate">ACTIVITIES</h3>
              <ol className="mt-4 divide-y divide-border-grey border-y border-border-grey">
                {s.activities.map((a) => (
                  <li key={a} className="flex items-center gap-3 py-3 text-sm text-charcoal">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-gold" />
                    {a}
                  </li>
                ))}
              </ol>
              <div className="mt-6 rounded-md bg-navy p-5 text-white">
                <p className="font-heading text-xs font-semibold tracking-[0.18em] text-gold">OUTPUT</p>
                <p className="mt-2 text-sm leading-relaxed">{s.output}</p>
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section className="on-dark bg-navy py-20 text-white sm:py-24" aria-labelledby="loop-heading">
        <Container>
          <SectionHeading id="loop-heading" dark eyebrow="CONTINUOUS IMPROVEMENT" title="Execution creates new information.">
            <p>Analyze, Structure and Execute form a repeatable approach.</p>
            <p>
              Execution reveals information that may change the original understanding of the problem. New evidence may require a
              different strategy, an improved framework or a revised solution.
            </p>
            <p>That is why improvement continues after implementation.</p>
          </SectionHeading>
          <ol aria-label="The improvement loop" className="mt-12 flex flex-wrap items-center gap-3">
            {loop.map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="rounded-md border border-white/20 bg-deep-navy px-4 py-2.5 font-heading text-sm font-semibold">
                  {step}
                </span>
                <span aria-hidden="true" className="font-heading text-gold">
                  {i === loop.length - 1 ? "↺" : "→"}
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand
        title="Start with the problem, not the assumption."
        body="Tell us what you are trying to understand, improve or build."
        cta="Start a Conversation"
      />
    </>
  );
}
