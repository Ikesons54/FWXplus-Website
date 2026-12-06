"use client";

import { createElement, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades content up as it scrolls into view. Content that is already on screen,
 * or visitors who prefer reduced motion, see it immediately with no animation.
 * Without JavaScript the content is simply visible.
 */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: "div" | "li";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const motion =
    state === "static"
      ? ""
      : `transition-[opacity,transform] duration-700 ease-out ${state === "hidden" ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100"}`;

  return createElement(
    as,
    {
      ref,
      className: `${motion} ${className}`.trim(),
      style: state === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined,
    },
    children,
  );
}
