import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ImproveIcon, InnovationIcon, StrategyIcon, SystemsIcon } from "@/components/ui/Icons";

const principles = [
  { Icon: StrategyIcon, title: "Strategic Thinking", text: "Structured analysis before execution." },
  { Icon: InnovationIcon, title: "Innovation", text: "Exploring better approaches to complex challenges." },
  { Icon: SystemsIcon, title: "Intelligent Systems", text: "Building purposeful digital and AI-enabled solutions." },
  { Icon: ImproveIcon, title: "Continuous Improvement", text: "Learning, observing and improving over time." },
] as const;

// Decorative composition: tangled lines (complexity) resolving into an ordered grid (clarity).
function ClarityArt() {
  const grid = Array.from({ length: 7 }, (_, i) => 330 + i * 40);
  const rows = Array.from({ length: 8 }, (_, i) => 90 + i * 55);
  return (
    <svg viewBox="0 0 620 560" className="h-full w-full" role="presentation" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="#E5E7EB" strokeOpacity="0.22" strokeWidth="1.2">
        <path d="M-20 90 C 90 20, 140 220, 250 130 S 330 40, 370 200" />
        <path d="M-20 170 C 70 260, 170 60, 260 210 S 340 330, 380 250" />
        <path d="M-20 250 C 100 160, 150 380, 250 280 S 330 160, 390 300" />
        <path d="M-20 330 C 60 420, 190 220, 270 340 S 350 460, 400 350" />
        <path d="M-20 410 C 110 330, 160 500, 260 400 S 340 300, 410 400" />
        <path d="M-20 490 C 80 560, 170 380, 280 470 S 360 540, 420 450" />
        <path d="M30 -10 C 120 120, 40 200, 160 300 S 230 440, 330 560" />
        <path d="M120 -10 C 60 100, 200 160, 150 290 S 90 440, 210 560" />
      </g>
      <g stroke="#E5E7EB" strokeOpacity="0.14" strokeWidth="1">
        {grid.map((x) => (<line key={x} x1={x} y1="40" x2={x} y2="520" />))}
        {rows.map((y) => (<line key={y} x1="330" y1={y} x2="590" y2={y} />))}
      </g>
      <path d="M-20 300 C 120 300, 200 300, 330 300 L 590 300" fill="none" stroke="#D4AF37" strokeWidth="2" />
      <g fill="#D4AF37">
        <rect x="552" y="262" width="76" height="10" transform="translate(-30 33)" />
        <rect x="581" y="233" width="10" height="76" transform="translate(-30 33)" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-white" aria-labelledby="hero-heading">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[55%] lg:block">
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/60 to-transparent" />
        <ClarityArt />
      </div>
      <div aria-hidden="true" className="absolute inset-0 opacity-30 lg:hidden">
        <ClarityArt />
      </div>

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
