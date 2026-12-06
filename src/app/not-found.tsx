import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="on-dark bg-navy text-white">
      <Container className="flex min-h-[60vh] flex-col justify-center py-24">
        <p className="font-heading text-sm font-semibold tracking-[0.18em] text-gold">404</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">This page could not be found.</h1>
        <p className="mt-5 max-w-xl text-lg text-silver">
          The page may have moved, or it is still being built. Try the homepage or get in touch.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <ButtonLink href="/" arrow>Back to Home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary-dark" arrow>Contact FWXplus</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
