"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ScrollTrigger } from "@/lib/gsap";
import { useReveal } from "@/lib/use-reveal";
import { capabilities, credentials } from "@/lib/site";

const credentialTiles = credentials.map((c) => ({ title: c.title, label: c.issuer }));
const toolkitTiles = capabilities.flatMap((g) => g.items.map((item) => ({ title: item.replace(/\s*\(.*\)$/, ""), label: g.title })));

function Rail({ tiles, railRef }: { tiles: Array<{ title: string; label: string }>; railRef: (el: HTMLDivElement | null) => void }) {
  return (
    <div ref={railRef} className="rail" role="group" aria-label="Scrollable tiles">
      <div className="flex w-max gap-[var(--col-gap)]" style={{ paddingInline: "var(--edge)" }}>
        {[0, 1, 2].flatMap((copy) =>
          tiles.map((tile, i) => (
            <div
              key={`${copy}-${i}`}
              className="flex h-40 w-[20rem] shrink-0 flex-col justify-between rounded-sm border border-ink p-6 sm:w-[24rem]"
              aria-hidden={copy > 0}
            >
              <p className="t-label text-muted">{tile.label}</p>
              <p className="t-h3 text-[1.5rem] leading-[1.15]">{tile.title}</p>
            </div>
          )),
        )}
      </div>
    </div>
  );
}

/**
 * Two rails of tiles. Scrolling the page slides them in opposite directions.
 * Drag, swipe, trackpad or the arrow buttons take over; the page scroll then continues from where you left them.
 */
export function TileRails() {
  const root = useRef<HTMLElement>(null);
  const rails = useRef<HTMLDivElement[]>([]);
  useReveal(root);

  useEffect(() => {
    const els = rails.current.filter(Boolean);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = els.map(() => ({ offset: 0, setting: false }));
    let progress = 0;
    const cleanups: Array<() => void> = [];

    const travel = (el: HTMLElement) => el.scrollWidth / 3;
    const base = (el: HTMLElement, i: number) => travel(el) + (i === 1 ? -1 : 1) * (progress - 0.5) * travel(el);
    const maxLeft = (el: HTMLElement) => el.scrollWidth - el.clientWidth;
    const apply = (el: HTMLElement, i: number) => {
      state[i].setting = true;
      el.scrollLeft = Math.min(maxLeft(el), Math.max(0, base(el, i) + state[i].offset));
      requestAnimationFrame(() => (state[i].setting = false));
    };

    els.forEach((el, i) => {
      // Any manual movement (drag, swipe, trackpad, arrows) re-bases the scroll-linked position.
      const onScroll = () => {
        if (!state[i].setting) state[i].offset = el.scrollLeft - base(el, i);
      };
      el.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => el.removeEventListener("scroll", onScroll));

      // Mouse drag. Touch and trackpad use native scrolling.
      let startX = 0;
      let startLeft = 0;
      let down = false;
      const onDown = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        down = true;
        startX = e.clientX;
        startLeft = el.scrollLeft;
        el.classList.add("is-dragging");
      };
      const onMove = (e: PointerEvent) => {
        if (down) el.scrollLeft = startLeft - (e.clientX - startX);
      };
      const onUp = () => {
        down = false;
        el.classList.remove("is-dragging");
      };
      el.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      cleanups.push(() => {
        el.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      });
    });

    els.forEach((el, i) => apply(el, i));

    if (!reduce) {
      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          progress = self.progress;
          els.forEach((el, i) => apply(el, i));
        },
      });
      cleanups.push(() => trigger.kill());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  const nudge = (dir: 1 | -1) => rails.current.forEach((el) => el?.scrollBy({ left: dir * 480, behavior: "smooth" }));

  return (
    <section ref={root} data-scene="Credentials" className="section overflow-hidden">
      <div className="wrap">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 md:col-span-9">
            <p className="eyebrow">Credentials and toolkit</p>
            <h2 className="t-h2 mt-8">
              <span data-line className="line-mask">
                <span className="block">Toolkit</span>
              </span>
            </h2>
          </div>
          <div className="col-span-12 flex gap-3 md:col-span-3 md:justify-end">
            <button type="button" onClick={() => nudge(-1)} aria-label="Scroll tiles back" className="btn size-[50px] border-ink !px-0 hover:bg-ink hover:text-signal">
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => nudge(1)} aria-label="Scroll tiles forward" className="btn size-[50px] border-ink !px-0 hover:bg-ink hover:text-signal">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="t-body mt-6 text-muted">Scroll, drag or use the arrows.</p>
      </div>
      <div className="mt-12 grid gap-[var(--col-gap)]">
        <Rail tiles={credentialTiles} railRef={(el) => { if (el) rails.current[0] = el; }} />
        <Rail tiles={toolkitTiles} railRef={(el) => { if (el) rails.current[1] = el; }} />
      </div>
    </section>
  );
}
