"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Stacked pages. Every [data-stack-card] sticks near the top, and the next card slides up over it.
 * While the next card travels, the card beneath shrinks slightly and darkens, so the pile reads as depth.
 * Sticky offsets are set in CSS from --stack-top and --stack-step, so the layout is identical with or without JS.
 */
export function useStack(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const dim = card.querySelector<HTMLElement>("[data-stack-dim]");
        const trigger = {
          trigger: next,
          start: "top 92%",
          end: () => `top ${parseFloat(getComputedStyle(next).top) || 88}px`,
          scrub: 0.5,
        };
        gsap.to(card, { scale: 0.94, ease: "none", scrollTrigger: trigger });
        if (dim) gsap.to(dim, { opacity: 0.4, ease: "none", scrollTrigger: trigger });
      });
    }, root);

    return () => ctx.revert();
  }, [root]);
}
