import Link from "next/link";
import { ArrowRight, ExternalIcon } from "@/components/ui/Icons";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Venture } from "@/types/venture";

export function VentureCard({ venture: v }: { venture: Venture }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-md border border-border-grey bg-white">
      <div aria-hidden="true" className="flex h-28 items-center justify-between bg-navy px-6">
        <span className="font-heading text-4xl font-bold text-gold">{v.name.charAt(0)}</span>
        <span className="font-heading text-xl font-bold text-white/30">+</span>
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
          <Link href={`/ventures/${v.slug}`} className="group inline-flex items-center gap-2 rounded font-heading text-sm font-semibold text-navy">
            <span className="underline decoration-gold decoration-2 underline-offset-4">
              View Details<span className="sr-only"> about {v.name}</span>
            </span>
            <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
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
    </li>
  );
}
