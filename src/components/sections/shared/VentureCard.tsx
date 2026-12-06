import Link from "next/link";
import { ArrowRight, ExternalIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Venture } from "@/types/venture";

export function VentureCard({ venture: v, index = 0 }: { venture: Venture; index?: number }) {
  return (
    <Reveal as="li" delay={(index % 3) * 120} className="flex">
      <div className="group relative flex w-full flex-col overflow-hidden rounded-md border border-border-grey bg-white transition-all duration-500 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-navy/10 focus-within:border-gold">
        {/* Gold line that traces around the card on hover */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-0.5 origin-top scale-y-0 bg-gold transition-transform delay-100 duration-500 ease-out group-hover:scale-y-100" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-0.5 origin-right scale-x-0 bg-gold transition-transform delay-200 duration-500 ease-out group-hover:scale-x-100" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-0.5 origin-bottom scale-y-0 bg-gold transition-transform delay-300 duration-500 ease-out group-hover:scale-y-100" />

        <div aria-hidden="true" className="relative flex h-28 items-center justify-between overflow-hidden bg-navy px-6">
          <span className="font-heading text-4xl font-bold text-gold transition-transform duration-500 ease-out group-hover:scale-110">
            {v.name.charAt(0)}
          </span>
          <span className="font-heading text-xl font-bold text-white/30 transition-all duration-500 ease-out group-hover:rotate-90 group-hover:text-gold">
            +
          </span>
          <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100" />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-heading text-xl font-semibold text-navy">{v.name}</h3>
            <StatusBadge status={v.status} />
          </div>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate">
            {v.category} · {v.ownership}
          </p>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal">{v.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={`/ventures/${v.slug}`} className="group/link inline-flex items-center gap-2 rounded font-heading text-sm font-semibold text-navy">
              <span className="underline decoration-gold decoration-2 underline-offset-4">
                View Details<span className="sr-only"> about {v.name}</span>
              </span>
              <ArrowRight className="transition-transform group-hover/link:translate-x-1" />
            </Link>
            {v.url && (
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded font-heading text-sm font-semibold text-navy hover:underline"
              >
                Visit<span className="sr-only"> {v.name} (opens in a new tab)</span>
                <ExternalIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
