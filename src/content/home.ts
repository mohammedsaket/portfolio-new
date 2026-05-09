import { resumePdfPath } from "@/config/site";

/** Cycles under your name in the hero (keep each phrase short for layout). */
export const heroRotatingPhrases = [
  "Senior Frontend Engineer",
  "Product-focused UI architect",
  "Enterprise SaaS & dashboards",
  "AI-enabled product interfaces",
  "Frontend leadership & delivery",
] as const;

/** Hero — above the fold positioning */
export const hero = {
  headline:
    "Building scalable, product-focused frontend systems for SaaS and enterprise platforms.",
  metrics: [
    "6+ years experience",
    "Apple enterprise programs",
    "AI product experience",
    "10+ engineers led",
    "Enterprise SaaS systems",
    "Product & UX ownership",
  ] as const,
  primaryCtas: [
    { label: "View projects", href: "/projects", variant: "primary" as const },
    {
      label: "Download résumé",
      href: resumePdfPath,
      variant: "secondary" as const,
    }
  ],
} as const;

export const trustedBy = {
  heading: "Experience across enterprise and high-growth teams",
  companies: [
    { name: "Apple", context: "via TCS, enterprise dashboards and insights" },
    {
      name: "Tata Consultancy Services",
      context: "technical leadership & contractual delivery",
    },
    { name: "Presto Labs", context: "AI productivity platform, remote principal role" },
    { name: "Scry AI", context: "current platform modernization & SSO programs" },
  ] as const,
};

export const aboutPreview = {
  id: "about",
  eyebrow: "About",
  title: "Engineering products, not just interfaces.",
  paragraphs: [
    "Over the past six years I’ve partnered with enterprise organizations, AI startups, and SaaS teams to ship frontend systems that balance scalability, usability, and measurable business impact.",
    "My work spans customer-facing dashboards, AI-assisted workflows, analytics experiences, authentication and SSO for enterprise tenants, and collaborative productivity interfaces.",
    "I routinely operate from roadmap and UX discussions through architecture, implementation, and production hardening—and I mentor engineers around consistency, ownership, and long-term maintainability.",
  ] as const,
  linkLabel: "Read the full story",
  linkHref: "/about",
} as const;

export const expertiseGroups = [
  {
    title: "Frontend engineering",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Design systems & modular UI",
      "Performance",
      "Core Web Vitals",
      "Accessibility (WCAG)",
      "Testing & quality gates",
    ],
  },
  {
    title: "Product & UX",
    items: [
      "Product ownership & roadmap input",
      "Workflow & journey design",
      "Stakeholder-ready communication",
      "SaaS onboarding & retention patterns",
      "Design collaboration (Figma)",
    ],
  },
  {
    title: "Architecture",
    items: [
      "Scalable frontend architecture",
      "Micro-frontends & integration",
      "Auth: OAuth 2.0",
      "Auth: SAML",
      "Auth: JWT",
      "Auth: SSO",
      "State management at scale",
      "Secure enterprise integrations",
    ],
  },
  {
    title: "Leadership",
    items: [
      "Team & technical mentorship",
      "Standards",
      "Reviews",
      "CI quality",
      "Cross-functional agile delivery",
      "Executive & client communication",
      "Hybrid / remote collaboration",
    ],
  },
] as const;

export const howIWork = {
  id: "how-i-work",
  eyebrow: "How I work",
  title: "Clarity from discovery to production",
  pillars: [
    {
      title: "Product thinking",
      body: "Usability and measurable outcomes ship alongside engineering excellence—I align UI decisions with customer and business priorities.",
    },
    {
      title: "Engineering philosophy",
      body: "Favor scalable systems over short-lived shortcuts; optimize for readability, observability, and iteration speed.",
    },
    {
      title: "Collaboration",
      body: "Partner tightly with PMs, designers, and backend peers from discovery through rollout, keeping feedback loops tight.",
    },
    {
      title: "Leadership",
      body: "Mentorship, architectural guardrails, and predictable delivery rhythms help teams compound quality over time.",
    },
  ] as const,
};

export const processSteps = {
  id: "process",
  eyebrow: "Process",
  title: "A delivery loop founders can trust",
  steps: [
    { title: "Discovery", subtitle: "Business goals, user pain, constraints" },
    { title: "UX & planning", subtitle: "Journeys, IA, prototyping touchpoints" },
    { title: "Architecture", subtitle: "Scalable frontend & integration design" },
    { title: "Development", subtitle: "Iterative builds with automated quality" },
    { title: "Optimization", subtitle: "Performance, a11y, analytics, iteration" },
  ] as const,
};

export const beyondFrontend = {
  id: "beyond-frontend",
  eyebrow: "Beyond frontend",
  title: "Where engineering meets product strategy",
  bullets: [
    "Hands-on roadmap input and pragmatic tradeoff framing",
    "Architecture decisions that unblock teams quarters ahead",
    "UX fluency—from flows to polishing micro-interactions",
    "Operational rigor across enterprise security & compliance realities",
    "Mentorship that reinforces ownership, clarity, and craft",
  ] as const,
};

export const testimonials = {
  id: "testimonials",
  eyebrow: "Testimonials",
  title: "What collaborators say",
  placeholder:
    "Pull 2–3 LinkedIn recommendations or short quotes from managers, founders, PMs, or design partners—specific wins beat vague praise.",
  quotes: [] as { quote: string; name: string; role: string }[],
};

export const resumeCta = {
  id: "resume",
  eyebrow: "Résumé",
  title: "ATS-friendly detail, on-page and downloadable",
  body: "Skills, milestones, certifications, and a structured timeline live on the résumé page. Download the PDF for an ATS-friendly document you can share anywhere.",
  primaryHref: "/resume",
  secondaryHref: resumePdfPath,
};

export const contactCta = {
  id: "contact",
  eyebrow: "Contact",
  title: "Building something ambitious?",
  subtitle:
    "Looking for a senior frontend engineer who can own UX, architecture, and production delivery globally? Reach out with context—I respond fastest to specificity.",
};

export const blogTeaser = {
  topics: [
    "Scaling enterprise React dashboards without slowing delivery",
    "Next.js routing & data architecture for SaaS tenants",
    "Designing humane AI-assisted productivity flows",
    "Leading frontend revamps across distributed teams",
    "Bridging SSO / SAML realities with pragmatic UX states",
    "Mentoring engineers toward ownership & documentation habits",
  ] as const,
};
