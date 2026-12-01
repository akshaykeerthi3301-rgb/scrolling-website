"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useReveal } from "@/lib/use-reveal";
import { cinematicScenes } from "@/lib/site";

/**
 * Background: three equal tiles on a shared row grid, each a link, plus a resume strip.
 * Labels, titles, copy, metrics and links each sit on one line across the three tiles.
 */
export function Beats() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  // Vertical tiles: each column starts lower than the one before and rises into one level line.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { y: i * 96 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: 0.6 },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="background" data-scene="Background" className="section">
      <div className="wrap">
        <p className="eyebrow">Background</p>
        <div className="mt-16 grid gap-y-16 md:grid-cols-12 md:grid-rows-[auto_auto_1fr_auto_auto] md:gap-x-[var(--col-gap)] md:gap-y-0">
          {cinematicScenes.map((scene) => (
            <Link
              key={scene.eyebrow}
              href={scene.href}
              data-tile
              className="group rounded-sm border border-ink p-6 transition-colors duration-300 ease-out hover:bg-ink hover:text-signal md:col-span-4 md:row-span-5 md:grid md:grid-rows-subgrid"
            >
              <p className="t-label opacity-60">{scene.eyebrow}</p>
              <h2 className="t-h3 mt-8">{scene.title}</h2>
              <p className="t-body mt-6 max-w-[34ch] opacity-75">{scene.copy}</p>
              <p className="t-label mt-8">{scene.metric}</p>
              <span className="t-label mt-8 inline-flex items-center gap-2">
                {scene.cta}
                <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          ))}
        </div>

        <Link
          href="/resume"
          data-reveal
          className="group mt-[var(--col-gap)] flex items-center justify-between gap-6 rounded-sm border border-ink p-8 transition-colors duration-300 ease-out hover:bg-ink hover:text-signal"
        >
          <span>
            <span className="t-h3 block">Resume and credentials</span>
            <span className="t-body mt-2 block opacity-70">Education, certifications and the toolkit, on one page.</span>
          </span>
          <ArrowUpRight size={28} aria-hidden="true" className="shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </section>
  );
}
