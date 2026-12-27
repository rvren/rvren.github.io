// Sourced from public/resume.pdf (Renjith_Viswalekshmi_Resume.pdf, Dec 2026). When the
// résumé changes, replace the PDF and reconcile this file against it.
// At Rafay the role is the UI only: say what the team does for a product's UI, never that
// it builds the product. The PDF is looser about this than the site should be.

export const profile = {
  name: "Renjith Rajendran Viswalekshmi",
  shortName: "Renjith Rajendran",
  title: "Builder · Maker · Tinkerer",
  subtitle: "Engineering Manager, Frontend",
  location: "Sunnyvale, CA",
  email: "rv.renjith2@gmail.com",
  linkedin: "https://linkedin.com/in/rvrenjith",
  github: "https://github.com/rvren",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Renjith_Viswalekshmi_Resume.pdf",
};

export const contact = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export const line = "I build things. It is what I like to do most.";

export const dayJob =
  "At Rafay Systems I lead the UI team for its AI infrastructure and LLM products.";

/** `art` is its drawing, in components/art/home.tsx. */
export const highlights: { stat: string; label: string; art: string }[] = [
  {
    stat: "182%",
    label: "company ARR growth, while my team built the console’s UI",
    art: "growth",
  },
  { stat: "35,000", label: "tests in the UI monorepo, from none", art: "tests" },
  { stat: "98%", label: "line coverage on core workspaces", art: "coverage" },
  { stat: "7", label: "engineers on the UI team, in the US and India", art: "team" },
];

export type Role = {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    title: "Engineering Manager, Frontend",
    company: "Rafay Systems",
    location: "Sunnyvale, CA",
    period: "Sep 2023 — Present",
    bullets: [
      "Manage the UI team, 7 engineers across Sunnyvale and Bengaluru; hired 5 and promoted 2. The team moves between product features, the test platform and AI tooling as priorities shift.",
      "Led the UI team through Rafay’s shift into GPU PaaS and AI infrastructure. We build the console UI of its GPU PaaS, which was demoed at NVIDIA GTC and the India AI Summit; the company’s ARR grew 182%.",
      "Lead the UI of Rafay’s LLM token router, from early concept to release: the screens for model routing rules, guardrails, and token usage and cost.",
      "Prototyped internal AI tools and shipped the ones that proved out — a sandbox that turns plain-English requirements into reviewable PRs for 6–8 PMs, designers and support engineers, plus a Test Console and an MCP server.",
      "Took the UI monorepo from no runnable tests to nearly 25,000 and 98% line coverage on core workspaces in under 6 weeks, and to 35,000 since, orchestrating parallel AI coding agents under enforced guardrails.",
      "Drove a React + Tailwind + shadcn/ui design system on Radix primitives that replaced Material UI on every Rafay product surface, and led the TypeScript migration.",
    ],
  },
  {
    title: "Lead UI Engineer",
    company: "Rafay Systems",
    location: "Bengaluru, India",
    period: "Oct 2021 — Sep 2023",
    bullets: [
      "Led 5 frontend engineers who built the UI of four products from zero: Environment Manager, Cost Management, Service Mesh and Network Policy.",
      "Created Rafay’s first design system on Material UI v5 and introduced Cypress as the first E2E framework.",
      "Improved performance by cutting bundle size, fixing re-render issues and caching expensive computations with React hooks.",
    ],
  },
  {
    title: "Senior Software Engineer II / Lead",
    company: "Akamai Technologies",
    location: "Bengaluru, India",
    period: "May 2018 — Sep 2021",
    bullets: [
      "Redesigned the Enterprise Application Access client used by 20,000+ Akamai employees; built AngularJS admin apps for configuring application access.",
      "Owned npm supply-chain security; promoted to Lead and named Exceptional Contributor (2019).",
    ],
  },
  {
    title: "Senior Frontend Engineer",
    company: "HealthifyMe",
    location: "Bengaluru, India",
    period: "May 2017 — Apr 2018",
    bullets: [
      "Built D3.js dashboards used by the CEO in board and investor presentations, and the React Native app for the coaching staff.",
      "Built web dashboards for in-app ads, workout and diet plans and coach follow-up, plus WebView integrations for marketing campaigns.",
    ],
  },
];

export const earlier: {
  title: string;
  company: string;
  period: string;
  note: string;
}[] = [
  {
    title: "Technology Lead",
    company: "Sporthood",
    period: "2016 — 2017",
    note: "First technology lead; web and React Native apps that cut paperwork by about 80%.",
  },
  {
    title: "Co-Founder",
    company: "Tymslot",
    period: "2015 — 2016",
    note: "Co-founded a booking startup; product, engineering and operations; 3,000+ bookings in 6 months.",
  },
  {
    title: "PL/SQL Developer",
    company: "Tata Consultancy Services",
    period: "2010 — 2015",
    note: "SQL performance tuning and production support.",
  },
];

// Stack: the résumé's skills, plus what the products above are built with (read from
// each repo's package.json and deploy folder, Nov 2026).
export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: [
      "React",
      "TypeScript",
      "Next.js",
      "Svelte",
      "Vue",
      "Redux",
      "Zustand",
      "TanStack Query",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "React Flow",
      "Recharts",
      "D3.js",
      "Motion",
      "three.js",
      "WebGPU",
    ],
  },
  {
    group: "Backend & data",
    items: [
      "Node.js",
      "PostgreSQL",
      "pgvector",
      "PGlite",
      "Drizzle ORM",
      "SQLite",
      "Zod",
      "REST APIs",
      "OpenTelemetry",
      "Tree-sitter",
      "Hono",
      "Cloudflare D1",
      "Durable Objects",
      "WebAuthn",
    ],
  },
  {
    group: "Desktop",
    items: [
      "Electron",
      "electron-vite",
      "electron-builder",
      "Auto-update",
      "macOS notarization",
    ],
  },
  {
    group: "AI & LLMs",
    items: [
      "Claude API",
      "MCP",
      "Ollama",
      "llama.cpp",
      "Transformers.js",
      "Embeddings",
      "Agent orchestration",
      "Guardrails",
    ],
  },
  {
    group: "Infra & tooling",
    items: [
      "Docker",
      "Docker Compose",
      "Terraform",
      "Cloudflare Workers",
      "GitHub Actions",
      "Turborepo",
      "pnpm workspaces",
      "Vite",
      "Webpack",
    ],
  },
  {
    group: "Quality",
    items: [
      "Vitest",
      "React Testing Library",
      "Playwright",
      "Cypress",
      "axe-core",
      "Coverage gates",
      "CI sharding",
    ],
  },
  {
    group: "Performance",
    items: [
      "Core Web Vitals",
      "Lighthouse",
      "Code splitting",
      "WCAG / ARIA",
      "i18n + RTL",
    ],
  },
  {
    group: "AI-native workflow",
    items: [
      "Claude Code",
      "Cursor",
      "Copilot",
      "MCP servers",
      "Agentic repos",
      "Parallel agents",
    ],
  },
  {
    group: "Leadership",
    items: [
      "Zero-to-one teams",
      "Leading through pivots",
      "Hiring",
      "Coaching",
      "Performance management",
      "Prototype to product",
      "OKRs",
      "Distributed teams",
    ],
  },
];

export const education = {
  degree: "B.Tech, Electrical Engineering",
  school: "TKM College of Engineering, India",
  period: "2006 — 2010",
};

export const awards: string[] = [
  "Exceptional Contributor — Akamai Technologies (2019)",
  "Best Employee — HealthifyMe (2017)",
  "On the Spot Award — Tata Consultancy Services (2014)",
  "Best Development Team — Tata Consultancy Services (2012)",
  "DELF (French language diploma) — Alliance Française de Bangalore",
];

export const languages: string[] = [
  "English",
  "Hindi",
  "Malayalam",
  "French (intermediate)",
];
