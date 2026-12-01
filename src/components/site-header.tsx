"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { identity } from "@/data/portfolioData";
import { navItems, profile } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center justify-between text-sm text-ink">
        <Link href="/" className="flex items-center gap-3" aria-label={`${profile.name} home`}>
          <span className="font-[family-name:var(--ff-body)] text-2xl font-extrabold tracking-tight">
            {identity.wordmark}
            <span className="opacity-50">*</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="t-label text-ink/70 transition-colors duration-300 hover:opacity-60"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="t-label inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-paper transition-colors duration-300 hover:bg-muted"
          >
            Get in touch
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-ink/20 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-paper px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 font-[family-name:var(--ff-body)] text-2xl"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
