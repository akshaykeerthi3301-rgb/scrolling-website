"use client";

import { useRef } from "react";
import { useReveal } from "@/lib/use-reveal";
import { useStack } from "@/lib/use-stack";
import { achievements, experience, profile } from "@/lib/site";

const themes = [
  "bg-ink text-signal",
  "bg-signal text-ink",
  "bg-paper-2 text-ink",
  "bg-ink text-signal",
  "bg-signal text-ink",
] as const;

export function ProfileSection() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  useStack(root);

  return (
    <section ref={root} id="profile" data-scene="Profile" className="section">
      <div className="wrap grid-12 gap-y-16">
        <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Profile</p>
          <h2 className="t-h2 mt-8">
            <span data-line className="line-mask">
              <span className="block">Experience</span>
            </span>
          </h2>
          <p data-reveal className="t-lead mt-8 max-w-[28rem]">
            {profile.summary}
          </p>
          <div className="mt-16 grid grid-cols-2 gap-x-[var(--col-gap)] gap-y-12">
            {achievements.map((item, index) => (
              <div key={item.label} data-reveal data-delay={index * 0.08} className="border-t border-ink pt-6">
                <p className="t-stat">{item.value}</p>
                <p className="t-label mt-6">{item.label}</p>
                <p className="t-body mt-2 text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div className="flex flex-col gap-[var(--col-gap)] pb-[var(--stack-step)]">
            {experience.map((exp, index) => (
              <article
                key={`${exp.company}-${exp.role}`}
                data-stack-card
                style={{ top: `calc(var(--stack-top) + ${index} * var(--stack-step))` }}
                className={`stack-card relative flex h-[26rem] flex-col justify-between overflow-hidden rounded-sm p-6 md:h-[24rem] md:p-10 ${themes[index % themes.length]}`}
              >
                <div data-stack-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
                <div className="t-label relative flex items-center justify-between gap-4">
                  <span>{exp.period}</span>
                </div>
                <div className="relative py-8">
                  <p className="t-h3">{exp.role}</p>
                  <p className="t-body mt-2 opacity-70">
                    {[exp.company, exp.location].filter(Boolean).join(", ")}
                  </p>
                  <p className="t-body mt-6 max-w-[40ch]">{exp.highlight}</p>
                </div>
                <p className="t-label relative inline-block self-start rounded-full border border-current px-4 py-2">{exp.metric}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
