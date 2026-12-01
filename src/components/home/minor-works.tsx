"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useReveal } from "@/lib/use-reveal";
import { labWorks } from "@/lib/works";

const chip = {
  live: "bg-emerald-200 text-emerald-900",
  code: "bg-sky-200 text-sky-900",
  private: "bg-ink/10 text-ink/70",
} as const;

const card =
  "flex w-[82vw] shrink-0 snap-start flex-col justify-between rounded-sm border border-ink p-6 sm:w-[28rem] min-h-[26rem] lg:h-[28rem]";

export function MinorWorks() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useReveal(section);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current;
      if (!el) return;
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={section}
      id="minor-works"
      data-scene="Minor works"
      className="flex flex-col justify-center overflow-hidden py-[var(--section-y)] lg:min-h-svh lg:py-24"
    >
      <div className="wrap">
        <p className="eyebrow">Minor works</p>
        <h2 className="t-h2 mt-8">
          <span data-line className="line-mask">
            <span className="block">Smaller builds</span>
          </span>
        </h2>
        <p data-reveal className="t-lead mt-8 max-w-[36rem] text-ink/70">
          Smaller builds and experiments. Each is labelled live, code-only or private, and each has its own write-up.
        </p>
      </div>

      <div
        ref={track}
        style={{ paddingInline: "var(--edge)" }}
        className="mt-16 flex snap-x scroll-px-5 gap-[var(--col-gap)] overflow-x-auto pb-6 lg:w-max lg:snap-none lg:overflow-visible"
      >
        {labWorks.map((work) => (
          <Link
            key={work.slug}
            href={`/projects/${work.slug}`}
            className={`${card} group transition-colors duration-300 ease-out hover:bg-ink hover:text-paper`}
          >
            <div>
              <div className="t-label flex items-center justify-between gap-4">
                <span>{work.year}</span>
                <span className={`rounded-full px-3 py-1 text-[10px] ${chip[work.status.kind]}`}>{work.status.label}</span>
              </div>
              <h3 className="t-h3 mt-8 uppercase">{work.title}</h3>
              <p className="t-label mt-3 opacity-60">
                {work.type} &middot; {work.year}
              </p>
              <p className="t-body mt-6 opacity-80">{work.summary}</p>
            </div>
            <span className="btn mt-6 self-start border-current">
              Read the case study
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
        <div className={`${card} justify-end border-dashed border-ink/40 text-ink/50`}>
          <h3 className="t-h3 uppercase">More to come</h3>
          <p className="t-body mt-3">New projects and minor works are added as they ship.</p>
        </div>
      </div>
    </section>
  );
}
