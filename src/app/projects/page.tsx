import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, profile } from "@/lib/site";
import { caseStudies, externalAction, labWorks, works, type Work } from "@/lib/works";

export const metadata: Metadata = {
  title: "Projects and minor works",
  description: `Projects and minor works by ${profile.name}: what is live, what is on GitHub, and the product decisions behind each.`,
};

const statusStyle = {
  live: "bg-emerald-100 text-emerald-800",
  code: "bg-sky-100 text-ink",
  private: "bg-neutral-200 text-neutral-700",
} as const;

function WorkCard({ work }: { work: Work }) {
  const external = externalAction(work);
  return (
    <article className="grid gap-8 rounded-sm border border-neutral-300 bg-white p-6 md:grid-cols-[0.8fr_1.2fr] md:p-8">
      <div>
        <span
          className={`inline-block rounded-sm px-2.5 py-1 text-xs font-semibold ${statusStyle[work.status.kind]}`}
        >
          {work.status.label}
        </span>
        <p className="mt-4 text-sm text-neutral-500">
          {work.type} / {work.year}
        </p>
        <h3 className="mt-3 text-3xl font-semibold leading-tight">{work.title}</h3>
        <p className="mt-4 text-base leading-8 text-neutral-600">{work.summary}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/projects/${work.slug}`} className="btn bg-ink text-signal hover:bg-muted">
            Read the case study
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          {external && (
            <a href={external.href} target="_blank" rel="noopener noreferrer" className="btn border-ink hover:bg-ink hover:text-signal">
              {external.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <ul className="grid content-start gap-3 text-sm text-neutral-700">
        {work.points.map((point) => (
          <li key={point} className="flex items-start gap-2">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function WorkPage() {
  const siteUrl = getSiteUrl();

  return (
    <main className="bg-paper pt-24 text-neutral-950">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${profile.name} projects and minor works`,
          url: `${siteUrl}/projects`,
          hasPart: works.map((work) => ({
            "@type": "CreativeWork",
            name: work.title,
            url: `${siteUrl}/projects/${work.slug}`,
            description: work.summary,
          })),
        }}
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase text-muted">Work</p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-6xl">
            Projects and minor works.
          </h1>
          <p className="mt-6 text-base leading-8 text-neutral-600">
            Each entry says whether it is live, only on GitHub, or private, and
            which trade-offs were mine. More are added as they ship.
          </p>
        </div>

        <h2 id="projects" className="mt-16 scroll-mt-28 text-2xl font-semibold">
          Projects
        </h2>
        <div className="mt-6 grid gap-5">
          {caseStudies.map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </div>

        <h2 id="minor-works" className="mt-16 scroll-mt-28 text-2xl font-semibold">
          Minor works
        </h2>
        <div className="mt-6 grid gap-5">
          {labWorks.map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </div>
      </section>
    </main>
  );
}
