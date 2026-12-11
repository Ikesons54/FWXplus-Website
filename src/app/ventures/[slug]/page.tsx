import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { ExternalIcon } from "@/components/ui/Icons";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getVenture, publishedVentures } from "@/content/ventures";
import { pageMetadata } from "@/lib/metadata";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return publishedVentures.map((v) => ({ slug: v.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const venture = getVenture((await params).slug);
  if (!venture) return {};
  return pageMetadata({ title: venture.name, description: venture.description, path: `/ventures/${venture.slug}` });
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border-grey pt-8">
      <h2 className="font-heading text-xl font-semibold text-navy">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-charcoal">{children}</div>
    </section>
  );
}

function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function VenturePage({ params }: { params: Params }) {
  const venture = getVenture((await params).slug);
  if (!venture) notFound();
  const { detail: d } = venture;

  return (
    <>
      <section className="on-dark bg-navy text-white" aria-labelledby="venture-heading">
        <Container className="py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-silver">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/ventures" className="rounded hover:text-gold">Ventures</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{venture.name}</li>
            </ol>
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <StatusBadge status={venture.status} />
            <span className="text-xs font-semibold uppercase tracking-wider text-silver">{venture.category}</span>
          </div>
          <h1 id="venture-heading" className="mt-5 text-4xl font-bold sm:text-5xl">{venture.name}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver">{venture.description}</p>
          {venture.url && (
            <a
              href={venture.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex min-h-11 items-center gap-2 rounded-md bg-gold px-5 py-2.5 font-heading text-sm font-semibold text-navy transition-colors hover:bg-[#e0bd4d]"
            >
              Visit {venture.name}
              <span className="sr-only">(opens in a new tab)</span>
              <ExternalIcon />
            </a>
          )}
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_18rem]">
          <div className="space-y-10">
            <Block title="Overview"><p>{d.overview}</p></Block>
            {d.problem && <Block title="The problem"><p>{d.problem}</p></Block>}
            {d.audience && <Block title="Who it is for"><p>{d.audience}</p></Block>}
            {(d.available || d.planned) && (
              <Block title="What it offers">
                {d.available && (
                  <>
                    <h3 className="font-heading text-sm font-semibold text-navy">Available now</h3>
                    <Checklist items={d.available} />
                  </>
                )}
                {d.planned && (
                  <>
                    <h3 className="pt-3 font-heading text-sm font-semibold text-navy">Planned</h3>
                    <Checklist items={d.planned} />
                  </>
                )}
              </Block>
            )}
            <Block title="Current status"><p>{d.statusNote}</p></Block>
          </div>

          <aside aria-label="Venture facts" className="h-fit rounded-md border border-border-grey bg-light-grey p-6">
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="font-heading text-xs font-semibold tracking-[0.18em] text-slate">STATUS</dt>
                <dd className="mt-1 font-semibold text-navy">{venture.status}</dd>
              </div>
              <div>
                <dt className="font-heading text-xs font-semibold tracking-[0.18em] text-slate">CATEGORY</dt>
                <dd className="mt-1 font-semibold text-navy">{venture.category}</dd>
              </div>
              <div>
                <dt className="font-heading text-xs font-semibold tracking-[0.18em] text-slate">RELATIONSHIP</dt>
                <dd className="mt-1 font-semibold text-navy">{venture.ownership}</dd>
              </div>
            </dl>
          </aside>
        </Container>
      </section>

      <CtaBand
        title={`Interested in ${venture.name}?`}
        body="Have a question about this initiative, or an idea for something similar? Start a conversation with FWXplus."
        cta="Discuss this initiative"
      />
    </>
  );
}
