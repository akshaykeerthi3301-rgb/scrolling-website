import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { navItems, profile, socialLinks, trustPages } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className="wrap grid-12 gap-y-12 py-16">
        <div className="col-span-12 md:col-span-6">
          <p className="t-h3">{profile.name}</p>
          <p className="t-label mt-2 text-paper/50">{profile.location}</p>
          <p className="t-body mt-6 max-w-xl text-paper/60">{profile.summary}</p>
          <p className="t-body mt-4 text-paper/80">
            <a href="/akshay-keerthi-resume.pdf" target="_blank" rel="noopener" className="underline underline-offset-4 transition-colors duration-300 hover:opacity-60">Download resume (PDF)</a>
          </p>
          <p className="t-body mt-6 text-paper/80">
            Let&apos;s talk on <CopyEmail />
          </p>
        </div>

        <div className="col-span-6 md:col-span-3">
          <p className="t-label text-paper/50">Navigate</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-paper/70">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:opacity-60">
                {item.label}
              </Link>
            ))}
            {trustPages.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:opacity-60">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="col-span-6 md:col-span-3">
          <p className="t-label text-paper/50">Connect</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-paper/70">
            {socialLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 transition hover:opacity-60"
              >
                {item.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
