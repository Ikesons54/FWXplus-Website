import Image from "next/image";
import { site } from "@/config/site";

// "on-dark": white FWX + gold plus, for navy/dark backgrounds (header, footer, hero).
// "on-light": Midnight Navy FWX + gold plus, for white/light backgrounds.
export function Logo({ tone = "on-dark", className = "" }: { tone?: "on-dark" | "on-light"; className?: string }) {
  const src = tone === "on-dark" ? "/brand/fwxplus-mark-dark.svg" : "/brand/fwxplus-mark-light.svg";
  return <Image src={src} alt={`${site.brand} logo`} width={121} height={32} className={className} unoptimized />;
}
