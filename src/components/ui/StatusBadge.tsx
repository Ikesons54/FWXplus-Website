import type { VentureStatus } from "@/types/venture";

export function StatusBadge({ status }: { status: VentureStatus }) {
  const live = status === "Live";
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1 font-heading text-xs font-semibold text-white">
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${live ? "bg-gold" : "border border-gold"}`} />
      {status}
    </span>
  );
}
