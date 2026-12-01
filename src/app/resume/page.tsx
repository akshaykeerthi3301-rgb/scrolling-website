import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { certifications, education, identity } from "@/data/portfolioData";
import { capabilities, experience, profile } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}: education, certifications and experience in private banking, HR operations and AI product building.`,
};

function Heading({ children }: { children: string }) {
  return <h2 className="t-h3">{children}</h2>;
}

export default function ResumePage() {
  return (
    <main className="bg-paper pt-16 text-ink">
      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Resume</p>
          <h1 className="t-h2 mt-8">{identity.name}</h1>
          <p className="t-lead mt-8 max-w-[40rem]">{profile.summary}</p>
          <p className="t-body mt-6 max-w-[40rem] text-ink/70">{identity.buildNote}</p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a href="/akshay-keerthi-resume.pdf" target="_blank" rel="noopener" className="btn bg-ink text-signal hover:bg-muted">
              Download the PDF
              <Download size={16} aria-hidden="true" />
            </a>
            <Link href="/contact" className="btn border-ink hover:bg-ink hover:text-signal">
              Get in touch
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/projects" className="btn border-ink hover:bg-ink hover:text-paper">
              See the projects
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 border-t border-ink py-[var(--section-y)]">
        <div className="wrap">
          <Heading>Experience</Heading>
          <div className="mt-12 border-t border-ink">
            {experience.map((exp, index) => (
              <Reveal key={`${exp.company}-${exp.role}`} delay={index * 0.05}>
                <div className="grid-12 gap-y-3 border-b border-ink/20 py-8">
                  <p className="t-label col-span-12 text-muted md:col-span-3">{exp.period}</p>
                  <div className="col-span-12 md:col-span-9">
                    <p className="t-h3">{exp.role}</p>
                    <p className="t-body mt-1 text-muted">{[exp.company, exp.location].filter(Boolean).join(", ")}</p>
                    <p className="t-body mt-4 max-w-[52ch]">{exp.highlight}</p>
                    <p className="t-label mt-4 inline-block rounded-full border border-ink px-4 py-2">{exp.metric}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink py-[var(--section-y)]">
        <div className="wrap">
          <Heading>Education and certifications</Heading>
          <div className="grid-12 mt-12 gap-y-[var(--col-gap)]">
            {education.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="col-span-12 md:col-span-4">
                <div className="h-full rounded-sm border border-ink p-6">
                  <p className="t-label text-muted">{item.period}</p>
                  <p className="t-h3 mt-6 text-[1.5rem] leading-[1.2]">{item.title}</p>
                  <p className="t-body mt-3">{item.org}</p>
                  {item.note && <p className="t-body mt-2 text-muted">{item.note}</p>}
                </div>
              </Reveal>
            ))}
            {certifications.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="col-span-12 md:col-span-6">
                <div className="h-full rounded-sm border border-ink bg-paper-2 p-6">
                  <p className="t-label text-muted">Certification</p>
                  <p className="t-h3 mt-6 text-[1.5rem] leading-[1.2]">{item.title}</p>
                  <p className="t-body mt-3">{item.org}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink py-[var(--section-y)]">
        <div className="wrap">
          <Heading>Toolkit</Heading>
          <div className="grid-12 mt-12 gap-y-12">
            {capabilities.map((group, index) => (
              <Reveal key={group.title} delay={index * 0.08} className="col-span-12 md:col-span-4">
                <div className="border-t border-ink pt-6">
                  <p className="t-h3 text-[1.25rem] leading-[1.3]">{group.title}</p>
                  <ul className="t-body mt-6 grid gap-3 text-ink/75">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
