import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Capabilities",
  description: "Innovation and research, digital engineering, AI and intelligent systems, and strategic solutions at FWXplus.",
  path: "/capabilities",
});

const capabilities = [
  {
    id: "innovation-research",
    n: "01",
    title: "Innovation & Research",
    intro: [
      "Strong solutions begin with understanding the problem.",
      "We investigate challenges, evaluate opportunities and organize information to support better product and business decisions.",
    ],
    focus: [
      "Problem discovery and analysis",
      "Opportunity identification",
      "Product discovery",
      "Market and user research",
      "Evidence evaluation",
      "Idea validation",
      "Research frameworks",
      "Innovation strategy",
    ],
    value: "The objective is to reduce uncertainty before committing time and resources to a solution.",
  },
  {
    id: "digital-engineering",
    n: "02",
    title: "Digital Engineering",
    intro: [
      "We explore and develop digital systems that translate ideas and requirements into usable technology.",
      "Our digital engineering direction covers the design and development of digital experiences, applications and supporting systems.",
    ],
    focus: [
      "Corporate websites",
      "Web applications",
      "Mobile applications",
      "Backend systems",
      "APIs and integrations",
      "Database architecture",
      "Software architecture",
      "Application improvement and maintenance",
    ],
    value: "Technology should be designed around real requirements, users and operational needs.",
  },
  {
    id: "ai-intelligence",
    n: "03",
    title: "AI & Intelligent Systems",
    intro: [
      "Artificial intelligence creates opportunities to improve how information is processed, how tasks are performed and how decisions are supported.",
      "FWXplus explores practical applications of AI and automation where they offer meaningful value.",
    ],
    focus: [
      "AI integrations",
      "Workflow automation",
      "Intelligent assistants",
      "Data processing workflows",
      "AI-supported research",
      "Decision-support systems",
      "Process optimization",
      "AI application architecture",
    ],
    value: "AI should be applied responsibly, with clear objectives, appropriate safeguards and measurable usefulness.",
  },
  {
    id: "strategic-solutions",
    n: "04",
    title: "Strategic Solutions",
    intro: [
      "Some challenges are not solved by adding another application or tool. They require better processes, clearer architecture and more deliberate decisions.",
      "We focus on organizing complex requirements into structured approaches.",
    ],
    focus: [
      "Business process analysis",
      "Digital transformation planning",
      "Technology strategy",
      "Systems architecture",
      "Workflow optimization",
      "Operational problem analysis",
      "Product and implementation planning",
    ],
    value: "A well-structured approach makes complex work easier to understand, coordinate and execute.",
  },
] as const;

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero eyebrow="OUR CAPABILITIES" title="The right structure for the right challenge.">
        <p>
          From understanding a problem to developing and implementing a solution, FWXplus brings together research, technology and
          structured thinking to explore meaningful opportunities.
        </p>
      </PageHero>

      <nav aria-label="Capabilities on this page" className="border-b border-border-grey bg-white">
        <Container className="flex gap-6 overflow-x-auto py-4">
          {capabilities.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded font-heading text-sm font-semibold text-navy hover:text-gold">
              {c.title}
            </a>
          ))}
        </Container>
      </nav>

      {capabilities.map((c, i) => (
        <section
          key={c.id}
          id={c.id}
          aria-labelledby={`${c.id}-heading`}
          className={`py-20 sm:py-24 ${i % 2 === 0 ? "bg-white" : "bg-light-grey"}`}
        >
          <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="font-heading text-sm font-semibold text-gold-deep">{c.n}</p>
              <h2 id={`${c.id}-heading`} className="mt-3 text-3xl font-bold text-navy sm:text-4xl">{c.title}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal sm:text-lg">
                {c.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-8 border-l-2 border-gold pl-5 font-heading text-base font-medium text-navy">{c.value}</p>
            </div>
            <div>
              <h3 className="font-heading text-xs font-semibold tracking-[0.18em] text-slate">AREAS OF FOCUS</h3>
              <ul className="mt-4 divide-y divide-border-grey border-y border-border-grey">
                {c.focus.map((f) => (
                  <li key={f} className="flex items-center gap-3 py-3 text-sm text-charcoal">
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ))}

      <section className="on-dark bg-navy py-20 text-white sm:py-24" aria-labelledby="connect-heading">
        <Container>
          <SectionHeading id="connect-heading" dark eyebrow="HOW IT CONNECTS" title="Connected thinking. Complementary capabilities.">
            <p>The four areas are not isolated disciplines.</p>
            <p>
              Research can reveal an opportunity. Strategic thinking can organize the requirements. Digital engineering can develop the
              solution. Intelligent systems can support and improve its operation.
            </p>
            <p>The appropriate combination depends on the problem being addressed.</p>
          </SectionHeading>
        </Container>
      </section>

      <CtaBand
        title="Let’s understand your challenge."
        body="Tell us what you are trying to solve, improve or build. We can begin by understanding the opportunity and identifying an appropriate direction."
        cta="Discuss Your Project"
      />
    </>
  );
}
