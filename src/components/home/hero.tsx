"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight, Download } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReveal } from "@/lib/use-reveal";
import { profile } from "@/lib/site";
import { marqueeTags as phrases } from "@/data/portfolioData";
import { FloatingObjects } from "@/components/home/floating-objects";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const [first, ...rest] = profile.name.split(" ");

  useReveal(root);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // The name drifts up slightly slower than the page, so the hero leaves like a frame passing.
      gsap.to("[data-parallax]", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      // Marquee: constant drift that speeds up, and reverses, with scroll velocity.
      const loop = gsap.to(track.current, { xPercent: -50, ease: "none", duration: 32, repeat: -1 });
      let direction = 1;
      let boost = 0;
      let hover = 1;
      let hoverTarget = 1;
      const slow = () => (hoverTarget = 0.15);
      const fast = () => (hoverTarget = 1);
      band.current?.addEventListener("pointerenter", slow);
      band.current?.addEventListener("pointerleave", fast);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          direction = self.direction;
          boost = Math.min(5, Math.abs(self.getVelocity()) / 400);
        },
      });
      const tick = () => {
        boost *= 0.92;
        hover += (hoverTarget - hover) * 0.08;
        loop.timeScale(direction * (1 + boost) * hover);
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="intro" data-scene="Intro" className="relative flex min-h-svh flex-col overflow-x-clip pt-16">
      <FloatingObjects />
      <div className="wrap relative z-10 grid flex-1 grid-rows-[auto_1fr_auto] py-8 md:py-10">
        <div data-reveal className="grid-12 items-center">
          <p className="eyebrow col-span-12 justify-self-start md:col-span-9">
            Open to AI product, strategy, customer success and business development roles
          </p>
          <span className="t-label hidden text-right text-muted md:col-span-3 md:block">{profile.location}</span>
        </div>

        <h1 data-parallax className="t-display self-center py-10">
          <span data-line data-delay="0.1" className="line-mask">
            <span className="block">{first}</span>
          </span>
          <span data-line data-delay="0.22" className="line-mask">
            <span className="block">{rest.join(" ")}</span>
          </span>
        </h1>

        <div className="grid-12 items-end gap-y-8">
          <p data-reveal data-delay="0.5" className="t-lead col-span-12 md:col-span-6">
            {profile.summary}
          </p>
          <div data-reveal data-delay="0.6" className="col-span-12 flex flex-col gap-4 sm:flex-row md:col-span-6 md:justify-end">
            <a href="#projects" className="btn bg-ink text-signal hover:bg-muted">
              See the projects
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a href="/akshay-keerthi-resume.pdf" target="_blank" rel="noopener" className="btn border-ink hover:bg-ink hover:text-signal">
              Download resume
              <Download size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div ref={band} className="relative z-10 overflow-hidden border-y border-ink bg-ink py-4 text-paper" aria-hidden="true">
        <div ref={track} className="flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {phrases.map((phrase) => (
                <span key={`${copy}-${phrase}`} className="t-row flex items-center font-semibold">
                  <span className="px-6">{phrase}</span>
                  <span className="opacity-50">&#10038;</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
