import type { ProjectMeta } from "@/data/portfolioData";

/** Four-column metadata strip at the top of every case study. */
export function ProjectMetaBar({ meta }: { meta: ProjectMeta }) {
  const items: Array<[string, string]> = [
    ["Type", meta.type],
    ["Period", meta.period],
    ["Role", meta.role],
    ["Context", meta.context],
  ];
  return (
    <dl className="grid-12 mt-14 gap-y-8">
      {items.map(([label, value]) => (
        <div key={label} className="col-span-6 border-t border-ink pt-4 md:col-span-3">
          <dt className="t-label text-muted">{label}</dt>
          <dd className="t-body mt-2">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
