import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { PageHero } from "@/components/sections/shared/PageHero";
import { insightCategories, insights } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description: "Thinking from FWXplus on innovation, technology, AI, product development and business strategy.",
  path: "/insights",
});

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function InsightsPage() {
  const published = [...insights].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <>
      <PageHero eyebrow="INSIGHTS" title="Ideas, research and perspectives on what comes next.">
        <p>
          Explore thinking on innovation, technology, artificial intelligence, product development and the systems shaping how people
          and organizations operate.
        </p>
      </PageHero>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="library-heading">
        <Container>
          <h2 id="library-heading" className="sr-only">Insights library</h2>
          <p className="font-heading text-xs font-semibold tracking-[0.18em] text-slate">TOPICS WE WRITE ABOUT</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {insightCategories.map((c) => (
              <li key={c} className="rounded-full border border-navy/20 px-4 py-1.5 text-sm font-medium text-navy">{c}</li>
            ))}
          </ul>

          {published.length === 0 ? (
            <div className="mt-12 rounded-md border-t-4 border-gold bg-light-grey p-8 sm:p-12">
              <h3 className="font-heading text-2xl font-semibold text-navy">New perspectives are taking shape.</h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal">
                Our insights library is being prepared. Check back as we publish research, perspectives and practical ideas.
              </p>
            </div>
          ) : (
            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {published.map((a) => (
                <li key={a.slug} className="flex flex-col rounded-md border border-border-grey p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">{a.category}</p>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-navy">{a.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal">{a.summary}</p>
                  <p className="mt-5 text-xs text-slate">
                    {a.author} · <time dateTime={a.publishedAt}>{dateFormat.format(new Date(a.publishedAt))}</time>
                    {a.readingMinutes ? ` · ${a.readingMinutes} min read` : ""}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <CtaBand
        title="Have a topic you want us to explore?"
        body="Tell us about the questions you are working through. They often become the ideas worth writing about."
        cta="Contact FWXplus"
      />
    </>
  );
}
