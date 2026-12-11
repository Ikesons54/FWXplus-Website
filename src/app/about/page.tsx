import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "The identity, purpose, thinking and direction of Frameworks x+ (FWXplus).",
  path: "/about",
});

const values = [
  { name: "Innovation", text: "Challenge conventional thinking and explore better possibilities." },
  { name: "Evidence", text: "Use research, observation and validation to inform decisions." },
  { name: "Structure", text: "Turn complexity into understandable systems and processes." },
  { name: "Integrity", text: "Communicate honestly and act responsibly." },
  { name: "Precision", text: "Pay attention to details, quality and correctness." },
  { name: "Execution", text: "Move beyond ideas and work towards practical implementation." },
  { name: "Continuous improvement", text: "Learn from results and improve what is built." },
] as const;

const directions = [
  {
    title: "Proprietary Innovation & Product Development",
    text: "We identify opportunities, develop original concepts and build our own products, digital platforms, intelligent systems and technology-driven solutions.",
  },
  {
    title: "Strategic Solutions & Client Services",
    text: "We work with businesses, organizations and individuals to understand challenges, structure opportunities and develop solutions that support their objectives.",
  },
] as const;

const cycle = ["Analyze", "Structure", "Execute", "Observe", "Improve"] as const;

interface Leader {
  name: string;
  role: string;
  photo: string;
  bio: string[];
  focus: string[];
  vision?: string;
}

const leaders: Leader[] = [
  {
    name: "Isaac Offei Asante",
    role: "Founder & Chief Executive Officer",
    photo: "/images/founder-isaac-offei-asante.jpg",
    bio: [
      "Isaac Offei Asante is a Ghanaian software developer and entrepreneur based in the United Arab Emirates, and the founder of Frameworks x+ (FWXplus). Isaac is passionate about technology, web and mobile app development, innovation and building practical solutions to real-world problems.",
      "With interests spanning logistics, supply chain and digital entrepreneurship, Isaac believes in continuous learning, creative thinking and turning ideas into meaningful products. As Founder and Chief Executive Officer, Isaac sets the company’s vision and product direction, driven by curiosity, ambition and a commitment to building technology that makes a difference.",
    ],
    focus: ["Corporate Vision", "Innovation", "Opportunity Discovery", "Product Direction", "Strategic Development"],
  },
  {
    name: "Emmanuel Obeng Boateng",
    role: "Co-Founder & Chief Strategy and Operations Officer",
    photo: "/images/founder-emmanuel-obeng-boateng.jpg",
    bio: [
      "Emmanuel Obeng Boateng is a Ghanaian entrepreneur based in the United Arab Emirates, passionate about leveraging technology, innovation and strategic thinking to solve real-world problems and create sustainable business opportunities.",
      "His professional interests and experience span finance, business, operational management, project execution, systems development and stakeholder relations. His leadership approach is rooted in integrity, strategic execution, continuous improvement and long-term value creation.",
      "As Co-Founder and Chief Strategy and Operations Officer, Emmanuel contributes to the company’s strategic direction while leading the coordination of business operations, organizational systems, commercial opportunities and execution priorities.",
    ],
    focus: ["Corporate Strategy", "Business Operations", "Financial Coordination", "Project Governance", "Business Development", "Stakeholder Relations"],
  },
  {
    name: "Samuel Kwadjo Osae",
    role: "Head of Product Innovation & Digital Solutions",
    photo: "/images/samuel-kwadjo-osae.jpg",
    bio: [
      "Samuel Kwadjo Osae is a multidisciplinary professional working at the intersection of education, logistics operations, digital design and technology.",
      "At FWXplus, he contributes to product innovation and digital solutions, helping transform business challenges and emerging opportunities into practical product concepts and technology-driven solutions.",
      "Drawing on his operational experience, educational background and interest in AI-assisted digital development, Samuel focuses on understanding user needs, exploring product opportunities, improving customer experiences and supporting the development of solutions that address real-world problems.",
      "His responsibilities span product discovery, strategic product development, digital solution exploration, customer experience improvement and operational innovation.",
    ],
    focus: [
      "Product Discovery & Strategy",
      "Digital Solutions Development",
      "AI-Assisted Innovation",
      "Customer Experience",
      "Operational Improvement",
      "Product Research & Evaluation",
    ],
    vision: "Connecting people, technology and business through innovative solutions.",
  },
];

const questions = [
  "Why does a problem exist?",
  "What is creating the difficulty?",
  "What does the evidence tell us?",
  "What would a better system look like?",
  "How can an idea move from possibility to practical implementation?",
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="ABOUT FWXPLUS" title="We believe meaningful innovation begins with understanding.">
        <p>FWXplus is built around a simple idea: complex challenges deserve structured thinking and purposeful execution.</p>
        <p>
          We explore opportunities, develop technology and work towards practical solutions through research, engineering and
          continuous improvement.
        </p>
      </PageHero>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="who-heading">
        <Container>
          <SectionHeading id="who-heading" eyebrow="WHO WE ARE" title="An innovation company focused on turning ideas into practical solutions.">
            <p>
              Frameworks x+ (FWXplus) is an innovation-focused organization working across research, digital engineering, intelligent
              systems and strategic problem-solving.
            </p>
            <p>
              Our interests extend beyond building individual digital products. We are interested in understanding the systems behind
              problems, identifying opportunities for improvement and developing solutions that can create lasting value.
            </p>
            <p>
              Our work can take different forms: proprietary products, digital solutions, research initiatives and client-focused
              projects. The common foundation is a structured approach to innovation.
            </p>
          </SectionHeading>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {directions.map((d) => (
              <li key={d.title} className="border-t-2 border-gold bg-light-grey p-6 sm:p-8">
                <h3 className="font-heading text-lg font-semibold text-navy">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal">{d.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-charcoal">
            Through these two directions, FWXplus aims to build valuable intellectual property while helping solve meaningful problems
            beyond our own organization.
          </p>
        </Container>
      </section>

      <section className="on-dark bg-navy py-20 text-white sm:py-24" aria-label="Mission and vision">
        <Container className="grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 md:grid-cols-2">
          <div className="bg-deep-navy p-8 sm:p-10">
            <h2 className="font-heading text-sm font-semibold tracking-[0.18em] text-gold">OUR MISSION</h2>
            <p className="mt-4 text-xl leading-relaxed sm:text-2xl">
              To transform complex challenges into structured frameworks, intelligent solutions and meaningful execution.
            </p>
          </div>
          <div className="bg-deep-navy p-8 sm:p-10">
            <h2 className="font-heading text-sm font-semibold tracking-[0.18em] text-gold">OUR VISION</h2>
            <p className="mt-4 text-xl leading-relaxed sm:text-2xl">
              To become a globally recognized innovation company that develops valuable intellectual property, builds meaningful
              technology and creates systems that improve how people and organizations operate.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-light-grey py-20 sm:py-24" aria-labelledby="philosophy-heading">
        <Container>
          <SectionHeading id="philosophy-heading" eyebrow="OUR PHILOSOPHY" title="Every idea deserves proper structure.">
            <p>
              Before building a solution, we seek to understand the problem, examine the evidence, identify opportunities and establish a
              clear direction.
            </p>
          </SectionHeading>
          <ol aria-label="Our continuous cycle" className="mt-10 flex flex-wrap items-center gap-3">
            {cycle.map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="rounded-md bg-navy px-4 py-2.5 font-heading text-sm font-semibold text-white">{step}</span>
                {i < cycle.length - 1 && (
                  <span aria-hidden="true" className="font-heading text-gold">→</span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl font-heading text-base font-medium text-navy">
            Every challenge deserves thoughtful analysis. Every idea deserves proper structure. Every solution deserves purposeful execution.
          </p>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="leadership-heading">
        <Container>
          <SectionHeading id="leadership-heading" eyebrow="OUR LEADERSHIP" title="Meet our leadership team.">
            <p>
              FWXplus is driven by complementary leadership perspectives: innovation and vision, combined with strategic thinking and
              operational execution.
            </p>
          </SectionHeading>
          <ul className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {leaders.map((l, i) => (
              <Reveal as="li" key={l.name} delay={(i % 3) * 120} className="flex">
                <div className="group relative flex w-full flex-col overflow-hidden rounded-md border border-border-grey bg-white transition-all duration-500 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-navy/10">
                  {/* Gold line that traces around the card on hover, matching the venture cards */}
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-0.5 origin-top scale-y-0 bg-gold transition-transform delay-100 duration-500 ease-out group-hover:scale-y-100" />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-0.5 origin-right scale-x-0 bg-gold transition-transform delay-200 duration-500 ease-out group-hover:scale-x-100" />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-0.5 origin-bottom scale-y-0 bg-gold transition-transform delay-300 duration-500 ease-out group-hover:scale-y-100" />

                  <div className="relative h-80 w-full overflow-hidden bg-white">
                    <Image
                      src={l.photo}
                      alt={`${l.name}, ${l.role} at FWXplus`}
                      fill
                      sizes="(min-width: 1280px) 24rem, (min-width: 768px) 45vw, 90vw"
                      className="object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="relative flex flex-1 flex-col border-t-4 border-gold p-6 sm:p-8">
                    <h3 className="font-heading text-2xl font-semibold text-navy">{l.name}</h3>
                    <p className="mt-1 font-heading text-sm font-semibold text-gold-deep">{l.role}</p>
                    <div className="mt-5 flex-1 space-y-4 text-sm leading-relaxed text-charcoal">
                      {l.bio.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    {l.vision && (
                      <blockquote className="mt-6 border-l-2 border-gold pl-4 font-heading text-sm font-medium italic text-navy">
                        <span className="sr-only">Professional vision: </span>“{l.vision}”
                      </blockquote>
                    )}
                    <div className="mt-6 border-t border-border-grey pt-5">
                      <p className="font-heading text-xs font-semibold tracking-[0.18em] text-slate">FOCUS AREAS</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {l.focus.map((f) => (
                          <li
                            key={f}
                            className="rounded-full border border-navy/20 px-3 py-1 text-xs font-medium text-navy transition-colors duration-300 group-hover:border-gold/60"
                          >
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-light-grey py-20 sm:py-24" aria-labelledby="drives-heading">
        <Container className="grid gap-12 lg:grid-cols-2">
          <SectionHeading id="drives-heading" eyebrow="WHAT DRIVES US" title="We are driven by questions worth solving.">
            <p>These questions shape how we approach opportunities and development.</p>
          </SectionHeading>
          <ul className="space-y-4">
            {questions.map((q) => (
              <li key={q} className="border-l-2 border-gold bg-white px-5 py-4 font-heading text-base font-medium text-navy">
                {q}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="values-heading">
        <Container>
          <SectionHeading id="values-heading" eyebrow="OUR VALUES" title="Principles that guide how we work." />
          <ol className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.name} className="border-t border-border-grey pt-6">
                <p className="font-heading text-sm font-semibold text-gold-deep">0{i + 1}</p>
                <h3 className="mt-2 font-heading text-lg font-semibold text-navy">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{v.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-light-grey py-20 sm:py-24" aria-labelledby="direction-heading">
        <Container>
          <SectionHeading id="direction-heading" eyebrow="OUR DIRECTION" title="Building with a long-term perspective.">
            <p>
              FWXplus is focused on developing useful technology, exploring new opportunities and building intellectual property with
              practical applications.
            </p>
            <p>
              We recognize that meaningful products and systems require research, iteration, responsible decisions and consistent
              execution.
            </p>
            <p>Our direction is guided by long-term value rather than short-term attention.</p>
          </SectionHeading>
        </Container>
      </section>

      <section className="on-dark bg-navy py-20 text-white sm:py-24" aria-labelledby="matters-heading">
        <Container>
          <SectionHeading id="matters-heading" dark eyebrow="BUILDING WHAT MATTERS" title="Ideas into systems. Systems into solutions. Solutions into lasting value.">
            <p>
              At FWXplus, we recognize that meaningful progress requires more than ambition. It requires clear thinking, disciplined
              execution, collaboration and a willingness to continuously improve.
            </p>
          </SectionHeading>
        </Container>
      </section>

      <CtaBand title="Let’s explore what can be built." body="Have an opportunity, idea or challenge to discuss?" cta="Contact FWXplus" />
    </>
  );
}
