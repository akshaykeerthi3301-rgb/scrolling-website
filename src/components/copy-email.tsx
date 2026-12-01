"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/lib/site";

/** One-click copy with a mailto fallback. */
export function CopyEmail({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <span className={className}>
      <a href={`mailto:${profile.email}`} className="underline underline-offset-4 transition-colors duration-300 hover:opacity-60">
        {profile.email}
      </a>
      <button type="button" onClick={copy} className="ml-3 inline-flex items-center gap-1 align-middle transition-colors duration-300 hover:opacity-60" aria-label="Copy email address">
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        <span className="t-label">{copied ? "Copied" : "Copy"}</span>
      </button>
    </span>
  );
}
