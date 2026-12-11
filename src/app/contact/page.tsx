import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/sections/shared/PageHero";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Start a conversation with FWXplus about a project, opportunity or challenge.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="CONTACT FWXPLUS" title="Every meaningful solution begins with a conversation.">
        <p>Have a project, an opportunity or a challenge you would like to explore?</p>
        <p>Tell us a little about it. The first step is understanding what you are trying to achieve.</p>
      </PageHero>

      <section className="bg-white py-16 sm:py-20" aria-label="Contact form and details">
        <Container className="grid gap-12 lg:grid-cols-[1fr_20rem]">
          <ContactForm />

          <aside aria-labelledby="direct-heading" className="h-fit rounded-md bg-navy p-6 text-white sm:p-8">
            <h2 id="direct-heading" className="font-heading text-xs font-semibold tracking-[0.18em] text-gold">CONTACT DIRECTLY</h2>
            <p className="mt-4 text-sm leading-relaxed text-silver">Prefer email? Write to us and we will reply as soon as we can.</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 block break-all rounded font-heading text-lg font-semibold text-white underline decoration-gold decoration-2 underline-offset-4 hover:text-gold"
            >
              {site.email}
            </a>
          </aside>
        </Container>
      </section>
    </>
  );
}
