import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

export function CtaBand({
  title,
  body,
  cta,
  href = "/contact",
}: {
  title: string;
  body: string;
  cta: string;
  href?: string;
}) {
  return (
    <section className="on-dark bg-deep-navy py-20 text-white sm:py-24" aria-labelledby="cta-band-heading">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="cta-band-heading" className="text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">{body}</p>
          <div className="mt-9 flex justify-center">
            <ButtonLink href={href} arrow>{cta}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
