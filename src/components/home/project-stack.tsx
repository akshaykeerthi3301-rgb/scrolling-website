"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useReveal } from "@/lib/use-reveal";
import { useStack } from "@/lib/use-stack";
import { caseStudies, externalAction } from "@/lib/works";

const themes = [
  { card: "bg-ink text-signal", muted: "text-signal/60", rule: "border-signal/25", btn: "bg-signal text-ink hover:bg-paper", chip: "eyebrow" },
  { card: "bg-signal text-ink", muted: "text-ink/65", rule: "border-ink/25", btn: "bg-ink text-signal hover:bg-muted", chip: "eyebrow !bg-ink !text-signal [&::before]:!bg-signal" },
  { card: "bg-paper-2 text-ink", muted: "text-ink/60", rule: "border-ink/25", btn: "bg-ink text-signal hover:bg-muted", chip: "eyebrow !bg-ink !text-signal [&::before]:!bg-signal" },
  { card: "bg-ink text-signal", muted: "text-signal/60", rule: "border-signal/25", btn: "bg-signal text-ink hover:bg-paper", chip: "eyebrow" },
] as const;

const dot = { live: "bg-emerald-500", code: "bg-sky-500", private: "bg-current opacity-40" } as const;

/** Each project is one page in a pile: it sticks, and the next project slides up over it. */
export function ProjectStack() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  useStack(root);

  return (
    <section ref={root} id="projects" data-scene="Projects" className="section">
      <div className="wrap">
        <p className="eyebrow">Projects</p>
        <h2 className="t-h2 mt-8">
          <span data-line className="line-mask">
            <span className="block">What I have built</span>
          </span>
        </h2>
        <p data-reveal className="t-lead mt-8 max-w-[36rem] text-ink/70">
          Each one has a full case study: what broke, what I decided, what it cost, and what is still unknown.
        </p>

        <div className="mt-16 flex flex-col gap-[var(--col-gap)] pb-[var(--stack-step)]">
          {caseStudies.map((work, index) => {
            const theme = themes[index % themes.length];
            const external = externalAction(work);
            return (
              <article
                key={work.slug}
                data-stack-card
                style={{ top: `calc(var(--stack-top) + ${index} * var(--stack-step))` }}
                className={`stack-card relative flex h-[34rem] overflow-hidden rounded-sm md:h-[40rem] ${theme.card}`}
              >
                <div data-stack-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
                {/* The whole card opens the case study. The two buttons sit above this layer. */}
                <Link href={`/projects/${work.slug}`} aria-label={`Read the ${work.title} case study`} className="absolute inset-0 z-10" />

                <div className="pointer-events-none relative z-20 flex w-full flex-col justify-between p-6 md:p-12">
                  <div className="t-label grid-12 items-center">
                    <span className="col-span-6">
                      <span className={theme.chip}>Case study</span>
                    </span>
                    <span className="col-span-6 flex items-center justify-end gap-3">
                      <span className={`size-2 rounded-full ${dot[work.status.kind]}`} aria-hidden="true" />
                      <span className="hidden sm:inline">{work.status.label}</span>
                    </span>
                  </div>

                  <div className="py-8 md:py-10">
                    <h3 className="t-h2">{work.title}</h3>
                    <p className={`t-label mt-4 ${theme.muted}`}>
                      {work.type} &middot; {work.year}
                    </p>
                  </div>

                  <div className={`grid-12 gap-y-6 border-t pt-8 ${theme.rule}`}>
                    <p className="t-body col-span-12 line-clamp-3 md:col-span-6 md:line-clamp-none">{work.summary}</p>
                    <ul className={`t-body col-span-12 hidden gap-2 md:col-span-4 md:col-start-8 md:grid ${theme.muted}`}>
                      {work.points.slice(0, 3).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="pointer-events-auto col-span-12 flex flex-col gap-3 sm:flex-row">
                      <Link href={`/projects/${work.slug}`} className={`btn ${theme.btn}`}>
                        Read the case study
                        <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                      {external && (
                        <a href={external.href} target="_blank" rel="noopener noreferrer" className="btn border-current hover:opacity-70">
                          {external.label}
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <Link
          href="/projects"
          data-reveal
          className="group mt-16 flex items-center justify-between gap-6 rounded-sm border border-ink p-8 transition-colors duration-300 ease-out hover:bg-ink hover:text-signal md:p-10"
        >
          <span className="t-h3">All projects and minor works</span>
          <ArrowUpRight size={28} aria-hidden="true" className="shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </section>
  );
}
