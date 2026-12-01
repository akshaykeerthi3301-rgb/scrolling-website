"use client";

import { useEffect, useState } from "react";

/** Names the section currently on screen. No numbers. */
export function SceneCounter() {
  const [name, setName] = useState("Intro");

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setName((entry.target as HTMLElement).dataset.scene ?? "");
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="t-label pointer-events-none fixed bottom-6 z-40 hidden text-white mix-blend-difference md:block"
      style={{ left: "var(--edge)" }}
    >
      {name}
    </div>
  );
}
