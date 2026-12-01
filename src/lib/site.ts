import type { LucideIcon } from "lucide-react";
import { BrainCircuit, Briefcase, Layers3 } from "lucide-react";

export const profile = {
  name: "Akshay Keerthi",
  domain: "akshaykeerthi.vercel.app",
  title:
    "Akshay Keerthi: IIM Sambalpur MBA who builds AI products. Private banking at ICICI Bank and HR operations at Amazon.",
  email: "akshaykeerthi3301@gmail.com",
  phone: "+91-8606366187",
  location: "Bangalore, India",
  linkedin: "https://linkedin.com/in/akshay-keerthi-rgb",
  github: "https://github.com/akshaykeerthi3301-rgb",
  availability:
    "Open to roles across AI product, strategy, sales and business development, and people operations.",
  summary:
    "IIM Sambalpur MBA. I build with AI. I have worked in a client-facing role in private banking at ICICI Bank, and in an employee-facing role in HR operations at Amazon.",
};

export function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ?? `https://${profile.domain}`
  ).replace(/\/$/, "");
}

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export const cinematicScenes = [
  {
    eyebrow: "Client-facing",
    title: "Private banking at ICICI Bank.",
    copy: "Manager for 150+ CXO, HNI and UHNI clients, with INR 500 Cr+ in assets under management.",
    metric: "INR 500 Cr+ AUM",
    href: "/resume#experience",
    cta: "See the experience",
  },
  {
    eyebrow: "Employee-facing",
    title: "HR operations at Amazon.",
    copy: "HR Associate resolving 300–400 employee-relations cases a month for a globally distributed workforce, with 90%+ satisfaction.",
    metric: "300–400 cases a month",
    href: "/resume#experience",
    cta: "See the experience",
  },
  {
    eyebrow: "Building with AI",
    title: "Products built with AI.",
    copy: "Founder of Jobinko, a live AI job-discovery platform, plus three more projects with written case studies.",
    metric: "Live: jobinko.in",
    href: "/projects",
    cta: "See the projects",
  },
];

export type Capability = {
  icon: LucideIcon;
  title: string;
  body: string;
  items: string[];
};

export const capabilities: Capability[] = [
  {
    icon: Layers3,
    title: "Product & discovery",
    body: "Setting priorities from users and data, and writing down why.",
    items: [
      "User interviews and usage data to set priorities (Jobinko)",
      "Build-or-cut calls on evidence: dropped salary matching when few listings showed pay",
      "Product requirement documents, roadmaps and decision logs",
      "Tiered packaging and go-to-market (Mind Customs)",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI products & quality",
    body: "Owning what gets built, the quality bar and the release call.",
    items: [
      "Quality bars for AI features: a 633-test release gate (Jobinko)",
      "Rollback decisions: pulled a feature within a day when 78% of outputs failed checks",
      "Guardrails: code decides, models read and explain",
      "Built with AI coding tools: Claude, Claude Code, Next.js and Supabase",
    ],
  },
  {
    icon: Briefcase,
    title: "Stakeholder & enterprise execution",
    body: "Working with clients, policy owners and operations teams.",
    items: [
      "Single point of contact for 150+ CXO, HNI and UHNI clients (ICICI Bank)",
      "Changed a card-eligibility policy with a data-backed case to product and senior stakeholders",
      "300–400 employee-relations cases a month with Legal, Payroll and Operations (Amazon)",
      "Excel (advanced), SQL (basic), Salesforce CRM, Notion",
    ],
  },
];

export type Insight = {
  slug: string;
  title: string;
  summary: string;
  published: string;
  readTime: string;
  tags: string[];
  sections: Array<{
    heading: string;
    body: string;
  }>;
};

export const insights: Insight[] = [
  {
    slug: "why-most-ai-strategies-fail",
    title: "Why most AI strategies fail before the first model ships",
    summary:
      "The gap between AI ambition and AI delivery is not technical — it is strategic. Most failures happen before anyone writes a line of code.",
    published: "2026-06-10",
    readTime: "5 min read",
    tags: ["AI Strategy", "GenAI", "Consulting"],
    sections: [
      {
        heading: "The strategy-tooling gap",
        body: "Most organisations treat AI strategy as a technology decision. Pick a model, pick a vendor, build a pipeline. But the real bottleneck is upstream: unclear business objectives, no success metrics, and no honest assessment of what the organisation can actually absorb. The best AI strategy starts with a business problem, not a model architecture.",
      },
      {
        heading: "Why hands-on experience matters",
        body: "Consultants who have never shipped an AI product give advice shaped by vendor demos and analyst reports. When you have built LLM pipelines, managed agentic workflows, and debugged prompt failures in production, your strategy recommendations carry a different weight. You know what breaks.",
      },
      {
        heading: "The responsible AI question nobody asks early enough",
        body: "Governance, safety boundaries, and responsible AI considerations are not post-launch checkboxes. They shape architecture decisions from day one. A strategy that treats AI ethics as a compliance afterthought will face expensive rework — or worse, real harm. Build the guardrails into the design phase.",
      },
    ],
  },
  {
    slug: "genai-for-indias-63-million-smes",
    title: "GenAI for India's 63 million SMEs — the real opportunity",
    summary:
      "India's SME market is massive, underserved, and ready for GenAI tools that solve real problems — not enterprise features repackaged at a lower price.",
    published: "2026-06-05",
    readTime: "4 min read",
    tags: ["GenAI", "India", "SME"],
    sections: [
      {
        heading: "The market nobody is building for properly",
        body: "India has 63 million SMEs contributing 30% of GDP. Most cannot afford enterprise AI tooling, and most consumer AI tools do not solve their actual problems: creating a professional web presence, managing customer communication, generating marketing content, and handling basic operations digitally. The opportunity is not to sell AI — it is to sell outcomes that happen to use AI.",
      },
      {
        heading: "What I learned building WebCraft AI",
        body: "Building a GenAI agent that generates websites from natural language taught me that the technical challenge is secondary. The real challenge is understanding what a small business owner in Tier 2 India actually needs from a website — and delivering it without requiring them to learn prompt engineering. The product must disappear behind the outcome.",
      },
      {
        heading: "SaaS pricing for a market that pays differently",
        body: "Enterprise SaaS pricing models do not translate to Indian SMEs. Usage-based pricing, freemium tiers, and vernacular interfaces are not nice-to-haves — they are market entry requirements. The GTM roadmap must account for distribution through existing trust networks: CAs, local business associations, and regional digital service providers.",
      },
    ],
  },
  {
    slug: "domain-expertise-is-the-moat",
    title:
      "From private banking to AI consulting — domain expertise is the moat",
    summary:
      "In a world where everyone can access the same AI models, the differentiator is not technical skill — it is understanding the domain deeply enough to know which problems are worth solving.",
    published: "2026-05-28",
    readTime: "4 min read",
    tags: ["Career", "AI", "Private Banking"],
    sections: [
      {
        heading: "Why domain knowledge compounds",
        body: "Managing INR 500 Cr+ in HNI assets taught me risk assessment, client psychology, and data-driven decision-making under uncertainty. Handling 300-400 employee relations cases monthly at Amazon taught me pattern recognition and process design at scale. These are not adjacent to AI consulting — they are the foundation of it.",
      },
      {
        heading: "The AI consultant who has shipped",
        body: "There is a meaningful difference between an AI consultant who recommends strategies and one who has built a 2,085-line trading engine, a multi-tenant SaaS platform, and a GenAI agent. When I advise on AI implementation, I am drawing on direct experience with API failures, prompt engineering edge cases, and the gap between demo and production.",
      },
      {
        heading: "Building at the intersection",
        body: "The most valuable AI consultants sit at the intersection of business domain expertise and technical implementation capability. An IIM MBA gives me the strategic vocabulary. Building five AI products gives me the technical credibility. The combination means I can talk to the C-suite about ROI and then sit down with the engineering team to ship it.",
      },
    ],
  },
];


export const experience = [
  {
    role: "Founder, Jobinko",
    company: "Jobinko",
    location: "Bengaluru",
    period: "2026 – Present",
    highlight: "Live AI job-discovery platform, built with AI coding tools. Indexes 23,718 listings a day from 1,567 company career pages.",
    metric: "5+ user interviews shaped priorities",
  },
  {
    role: "Go-to-market and brand growth, independent engagement",
    company: "Mind Customs",
    location: "Bengaluru",
    period: "Jul 2026 – Present",
    highlight: "Tiered service packages, locality segmentation, and visibility across Instagram, Google Business Profile and the website.",
    metric: "Leads up 8x, revenue up 50%+",
  },
  {
    role: "Manager",
    company: "ICICI Bank",
    location: "Bengaluru",
    period: "Jun 2025 – Jul 2026",
    highlight: "Single point of contact for 150+ CXO, HNI, UHNI and business clients, with INR 500 Cr+ AUM and 98% retention.",
    metric: "INR 22 Cr deficit halved in 3 months",
  },
  {
    role: "HR Operations Intern",
    company: "Scaleup Mission",
    location: "Remote",
    period: "Apr – May 2024",
    highlight: "Full-cycle hiring for 15+ roles across early-stage startups.",
    metric: "Offer-to-joining conversion up 22%",
  },
  {
    role: "HR Associate",
    company: "Amazon",
    location: "Hyderabad",
    period: "Apr 2022 – Jan 2023",
    highlight: "300–400 employee-relations cases a month for a globally distributed workforce, working with Legal, Payroll and Operations.",
    metric: "90%+ satisfaction within SLAs",
  },
];

export const credentials = [
  { title: "Executive Program in Forward Deployed AI Product Management", issuer: "IITM Pravartak via Futurense, in progress" },
  { title: "MBA, General Management", issuer: "IIM Sambalpur, 2023 – 2025" },
  { title: "B.Tech, Mechanical Engineering", issuer: "College of Engineering Muttathara, 2021" },
  { title: "Mutual Fund Distributors Certification", issuer: "NISM Series V-A, 2025" },
  { title: "Career Essentials in Generative AI", issuer: "Microsoft" },
  { title: "Responsible AI in Global Context", issuer: "United Nations" },
];

export const achievements = [
  { label: "Client retention", value: "98%", detail: "Fewer than 4 of 150+ clients lost at ICICI Bank" },
  { label: "Monthly leads", value: "8x", detail: "Mind Customs, independent engagement" },
  { label: "Listings a day", value: "23,718", detail: "From 1,567 company career pages, Jobinko" },
  { label: "Satisfaction", value: "90%+", detail: "On 300–400 cases a month at Amazon" },
];

export const stackHighlights = [
  "Python",
  "TypeScript",
  "Next.js",
  "Postgres",
  "LLM agents",
  "Evals",
  "Vercel",
];

export const socialLinks = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export const trustPages = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Editorial Policy", href: "/editorial-policy" },
];
