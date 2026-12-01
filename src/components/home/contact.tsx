"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useReveal } from "@/lib/use-reveal";
import { profile, socialLinks } from "@/lib/site";

export function ContactSection() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useReveal(root);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section ref={root} id="connect" data-scene="Contact" className="sticky bottom-0 z-0 flex min-h-svh flex-col justify-end bg-ink py-[var(--section-y)] text-paper">
      <div className="wrap">
        <p className="eyebrow eyebrow-dark">Contact</p>
        <h2 className="t-display mt-8">
          <span data-line className="line-mask">
            <span className="block">
              Let&apos;s <span className="text-signal/60">talk.</span>
            </span>
          </span>
        </h2>
        <p data-reveal className="t-lead mt-12 max-w-[40rem] text-paper/70">
          {profile.availability}
        </p>

        <div data-reveal className="mt-12 flex flex-col gap-4 sm:flex-row">
          <button type="button" onClick={copyEmail} className="btn bg-signal text-ink hover:bg-paper">
            {profile.email}
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span className="sr-only">{copied ? "Email copied" : "Copy email address"}</span>
          </button>
          <Link href="/contact" className="btn border-paper/40 hover:bg-paper hover:text-ink">
            Send a message
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="t-label mt-12 flex flex-wrap gap-8 text-paper/60">
          {socialLinks
            .filter((item) => item.href.startsWith("http"))
            .map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-300 hover:opacity-60"
              >
                {item.label}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
