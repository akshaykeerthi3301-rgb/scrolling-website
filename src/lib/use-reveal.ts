"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

/**
 * One reveal language for the whole site.
 *  [data-line]   masked line: the first child slides up (headlines)
 *  [data-reveal] fade and rise (everything else)
 * Optional data-delay (seconds) sequences elements in the same view.
 * Same easing and duration everywhere, so every section moves alike.
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
        gsap.from(el.firstElementChild, {
          yPercent: 110,
          duration: 1.2,
          ease: "power4.out",
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [root]);
}
