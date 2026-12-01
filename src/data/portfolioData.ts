// Content that is not a project: identity, marquee, view switcher, education, certifications and per-project metadata.
// Projects themselves live in src/lib/works.ts; experience in src/lib/site.ts.

export const identity = {
  wordmark: "Akshay",
  name: "Akshay Keerthi",
  buildNote:
    "I do not write production code. I build with AI coding tools (Claude, Claude Code) and own the product: what to build, the quality bar and the release call.",
};

export const marqueeTags = [
  "AI product strategy",
  "Forward deployed AI",
  "Client advisory",
  "HR operations",
  "Rapid prototyping",
];

export const education = [
  {
    title: "Executive Program in Forward Deployed AI Product Management",
    org: "IITM Pravartak, via Futurense Technologies",
    period: "In progress",
  },
  {
    title: "MBA, General Management",
    org: "IIM Sambalpur",
    period: "2023 – 2025",
    note: "Electives in marketing, consumer behaviour, retail, and sales and distribution. Placement Committee member.",
  },
  {
    title: "B.Tech, Mechanical Engineering",
    org: "College of Engineering Muttathara",
    period: "2017 – 2021",
  },
];

export const certifications = [
  { title: "Mutual Fund Distributors Certification (NISM Series V-A)", org: "NISM, 2025" },
  { title: "Career Essentials in Generative AI", org: "Microsoft" },
  { title: "Responsible AI in Global Context", org: "United Nations" },
];

export type ProjectMeta = { type: string; period: string; role: string; context: string };

export const projectMeta: Record<string, ProjectMeta> = {
  jobinko: { type: "Web app and Chrome extension", period: "2026 – Present", role: "Founder and product lead", context: "AI job discovery for India" },
  cashflowpilot: { type: "Autonomous sales agent demo", period: "Nov 2026", role: "Product owner", context: "Invoice-to-cash software for finance teams" },
  "autorag-eval": { type: "Multi-agent research with a judge", period: "Aug 2026", role: "Product owner", context: "Financial research" },
  "mind-customs": { type: "Go-to-market and brand growth", period: "Jul 2026 – Present", role: "Independent consultant", context: "D2C automotive service business, Bengaluru" },
  vendorsim: { type: "Training simulator", period: "Oct 2026", role: "Product owner and researcher", context: "Amazon Vendor Services" },
  fleetsense: { type: "Multi-tenant SaaS prototype", period: "Jun 2026", role: "Product owner", context: "Fleet operations" },
  "trading-research": { type: "Research and paper-trading bots", period: "Aug 2026", role: "Research lead", context: "NSE derivatives, paper only" },
  "webcraft-ai": { type: "Website generator", period: "Apr – May 2026", role: "Product owner", context: "Small business web presence" },
  "cloud-printer": { type: "Startup concept", period: "2023", role: "Solo founder", context: "Campus printing" },
};
