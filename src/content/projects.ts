export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  period: string;
  tagline: string;
  seoDescription: string;
  keywords: string[];
  flagship?: boolean;
  problem: string;
  role: string;
  challenges: string[];
  solutions: string[];
  impact: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "apple-enterprise-dashboard-systems",
    title: "Apple enterprise dashboards & centralized insights",
    company: "TCS · Technical Project Lead at Apple · London",
    period: "2020 — 2024",
    flagship: true,
    tagline:
      "Owning concurrent dashboard initiatives, reusable insights surfaces, and delivery systems for onsite enterprise stakeholders.",
    seoDescription:
      "Case study: leading Apple-facing dashboard platforms with centralized insights modules, ESLint & CI/CD rigor, and cross-functional mentorship across 10+ engineers.",
    keywords: [
      "enterprise dashboards",
      "frontend architecture",
      "insights modules",
      "React",
      "technical leadership",
    ],
    problem:
      "Apple’s internal analytics programs demanded multiple high-stakes dashboards with overlapping data narratives, brittle integrations, and inconsistent delivery pipelines across squads.",
    role:
      "Technical Project Lead overseeing three concurrent programs, aligning architecture patterns, mentorship, onsite delivery rhythms, and client communication while shipping customer-ready UI.",
    challenges: [
      "Fragmented component reuse causing regression risk during tight release trains.",
      "Integrating KPI modules across disparate data sources without bloating UX.",
      "Establishing repeatable quality gates (linting, tests, CI) that scale with team growth.",
      "Managing distributed execution across onsite London stakeholders.",
    ],
    solutions: [
      "Introduced a centralized insights module that collapsed duplicate effort and tightened integration timelines.",
      "Codified ESLint presets, branching strategy hooks, and automated testing expectations for enterprise-grade merges.",
      "Partnered closely with UX and analytics partners to converge on modular visualization patterns suited for executive consumption.",
      "Operationalized mentorship loops so juniors could independently own feature slices.",
    ],
    impact: [
      "~70% reduction in development overhead for reused insights workflows.",
      "~90% faster integration timelines for standardized analytics surfaces.",
      "Cost leverage (~70%) via architectural consolidation and repeatable delivery scaffolding.",
      "Scaled leadership across concurrent programs with onsite accountability.",
    ],
    stack: [
      "React",
      "TypeScript",
      "D3.js",
      "Highcharts",
      "MERN",
      "Webpack",
      "ESLint",
      "CI/CD",
    ],
  },
  {
    slug: "ai-productivity-platform",
    title: "AI-powered productivity & knowledge platform",
    company: "Presto Labs · Principal Full-Stack Engineer",
    period: "2024 — 2025",
    tagline:
      "Owning AI-assisted workflows—from ideation to production—for founders, designers, and power users collaborating globally.",
    seoDescription:
      "Building an AI-assisted productivity SaaS using React, Next.js, Storybook-focused design systems, and contextual collaboration UX.",
    keywords: [
      "AI workflows",
      "Next.js",
      "Storybook",
      "knowledge management",
      "frontend architecture",
    ],
    problem:
      "Founders needed a rapidly evolving workspace that blended contextual AI interactions, hierarchical knowledge modeling, rich document editing, and permission-safe collaboration across remote stakeholders.",
    role:
      "Principal engineer owning frontend architecture alongside hands-on execution—partnering daily with founders, design, and platform teams to prioritize bets and ship responsibly.",
    challenges: [
      "Shipping quickly without fragmenting UX across AI, documents, tasks, and permissions.",
      "Making AI assistance feel purposeful rather than intrusive within dense productivity flows.",
      "Maintaining cohesion while multiple squads iterated on orthogonal modules simultaneously.",
      "Operationalizing reusable UI grammar so demos could pivot without rewriting foundations.",
    ],
    solutions: [
      "Architected a Storybook-backed component lattice with strict tokens and documentation for cross-team reuse.",
      "Implemented contextual assistants, rich-text authoring, hierarchical workspaces, and collaboration primitives grounded in user research loops.",
      "Codified roadmap rituals with founders bridging customer telemetry and UX debt paydown.",
      "Introduced delivery checklists aligning accessibility, instrumentation, and performance budgets.",
    ],
    impact: [
      "Elevated experimentation velocity via reusable primitives and clarified ownership boundaries.",
      "Reduced UI inconsistencies materially through documented patterns and disciplined reviews.",
      "Positioned platform for international teams requiring AI-native productivity workflows.",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Storybook",
      "Collaborative UX",
      "AI-assisted flows",
    ],
  },
  {
    slug: "scry-ai-platform-revamp",
    title: "Scry AI platform revamp",
    company: "Scry AI · Senior Frontend Engineer",
    period: "2025 — Present",
    tagline:
      "End-to-end platform modernization—from UX onboarding to SSO-ready enterprise readiness.",
    seoDescription:
      "Leading a production Next.js/React revamp emphasizing modular architecture, SSO, OAuth, SAML, and UX improvements for onboarding and adoption.",
    keywords: [
      "Next.js rewrite",
      "enterprise SSO",
      "OAuth 2",
      "SAML",
      "onboarding UX",
    ],
    problem:
      "Enterprise buyers expected a cohesive product experience yet the incumbent UI carried inconsistent patterns, elongated onboarding friction, and architectural debt that slowed compliance-sensitive delivery.",
    role:
      "Senior frontend engineer leading the modernization—pairing roadmap-level conversations with granular implementation ownership across UX, accessibility, responsive behavior, and security-sensitive surfaces.",
    challenges: [
      "Balancing design refresh fidelity with phased adoption for existing tenants.",
      "Implementing SSO, OAuth 2.0, SAML, and JWT session handling tailored to differentiated enterprise policies.",
      "Educating collaborators on reusable module boundaries amid aggressive delivery timelines.",
      "Driving accessibility and responsiveness parity across breakpoints without regressing dashboards.",
    ],
    solutions: [
      "Architected modular React / Next.js / TypeScript systems with pragmatic boundaries for shared domain modules.",
      "Partnered tightly with PM + design starting in ideation, influencing flows in Figma and facilitating design critiques.",
      "Implemented hardened authentication/session flows aligned to enterprise mandates.",
      "Mentored engineers on architecture conventions, emphasizing maintainability vs. reactive patches.",
    ],
    impact: [
      "Elevated onboarding clarity and overall UX cohesion—unlocking smoother enterprise evaluations.",
      "Accelerated predictable feature throughput via disciplined UI architecture.",
      "Strengthened security posture demanded by SSO-heavy customers.",
      "Elevated frontend standards through mentorship-led reviews.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Figma", "OAuth · SAML · JWT"],
  },
];

export function getProjectBySlug(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}
