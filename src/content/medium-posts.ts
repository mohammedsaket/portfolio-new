/**
 * Mirrors your Medium library: titles + teasers from your profile.
 * `href` is the canonical Medium URL from Share → copy link.
 *
 * Alternate URL for duplicate listing (same title): technical debt also at
 * https://medium.com/@mohammedsaket/the-hidden-costs-of-technical-debt-and-how-to-tackle-it-effectively-e5ebae7655e4
 */

export type MediumPost = {
  id: string;
  title: string;
  summary: string;
  /** Label from Medium (for display). */
  published?: string;
  /** Full Medium article URL. Omit to fall back to profile URL in the UI. */
  href?: string;
};

/** Newest first */
export const mediumPosts: MediumPost[] = [
  {
    id: "ai-velocity-trap",
    title:
      "The “AI Velocity” Trap: Why Your Front-End Team is Shipping Faster but Breaking More",
    summary:
      "If you’ve spent the last half-decade or more living in Chrome DevTools and PR reviews, you’ve likely noticed a paradox emerging in our industry.",
    published: "Recent",
    href: "https://medium.com/@mohammedsaket/the-ai-velocity-trap-why-your-front-end-team-is-shipping-faster-but-breaking-more-a769a1a407f1",
  },
  {
    id: "senior-engineer-dilemma",
    title: "The Senior Engineer’s Dilemma: Why I’m Choosing Validation Over Implementation",
    summary:
      "In my career as a Senior Frontend Engineer, I’ve spent thousands of hours perfecting component libraries, optimizing render cycles, and shipping to production.",
    published: "Jan 30, 2026",
    href: "https://medium.com/@mohammedsaket/the-senior-engineers-dilemma-why-i-m-choosing-validation-over-implementation-8fca4efb9c82",
  },
  {
    id: "beyond-the-vibe",
    title: "Beyond the Vibe: Why Your Startup’s “Fast” Frontend is a Scaling Time Bomb",
    summary:
      "In the tech world of 2025, we are witnessing a massive shift in how products are built. The era of “Vibe Coding” is here.",
    published: "Dec 19, 2025",
    href: "https://medium.com/@mohammedsaket/beyond-the-vibe-why-your-startups-fast-frontend-is-a-scaling-time-bomb-a5e26c4d7aa9",
  },
  {
    id: "forward-deployed-engineers",
    title:
      "Why Everyone’s Talking About Forward Deployed Engineers: The Role Blurring All the Lines",
    summary:
      "There’s a new title that’s quietly become one of the most exciting and high-impact roles in tech: Forward Deployed Engineer (FDE).",
    published: "Nov 30, 2025",
    href: "https://medium.com/@mohammedsaket/why-everyones-talking-about-forward-deployed-engineers-the-role-blurring-all-the-lines-94a33584c1a6",
  },
  {
    id: "js-interview-event-loop",
    title:
      "JavaScript Interview Series — Part 2: Mastering the Event Loop (Microtasks, Macrotasks, Promises & …)",
    summary:
      "Understanding the JavaScript event loop is one of the most important topics for front-end interviews. It determines how your code executes.",
    published: "Nov 29, 2025",
    href: "https://medium.com/@mohammedsaket/javascript-interview-series-part-2-mastering-the-event-loop-microtasks-macrotasks-promises-b3b1de2b15c7",
  },
  {
    id: "js-interview-closures",
    title:
      "JavaScript Interview Series — Part 1: Mastering Closures (Questions, Answers & Real Interview Tips)",
    summary:
      "Closures are one of those JavaScript concepts that separate “knows the syntax” from “understands the language.” Interviewers bring them up constantly.",
    published: "Nov 14, 2025",
    href: "https://medium.com/@mohammedsaket/javascript-interview-series-part-1-mastering-closures-questions-answers-real-interview-tips-2fad3f948962",
  },
  {
    id: "ai-calendar-assistant",
    title: "How to Build Your AI Calendar Assistant: A 2025 Automation Guide",
    summary:
      "Leveraging AI Agents for Autonomous Frontend Testing and Self-Healing UIs in 2025.",
    published: "Oct 3, 2025",
    href: "https://medium.com/@mohammedsaket/how-to-build-your-ai-calendar-assistant-a-2025-automation-guide-a869875ac401",
  },
  {
    id: "event-driven-hyperscale",
    title: "Event-Driven Architectures: Master Hyperscale Data Consistency in 2025",
    summary: "Mastering Microservices Orchestration: A Deep Dive for Tech Leads.",
    published: "Oct 3, 2025",
    href: "https://medium.com/@mohammedsaket/event-driven-architectures-master-hyperscale-data-consistency-in-2025-b133d65deee3",
  },
  {
    id: "microservices-mayhem",
    title: "Microservices Mayhem? Conquer Data Contract Chaos!",
    summary: "Mastering Microservices Architecture: A Deep Dive for Senior Engineers.",
    published: "Oct 3, 2025",
    href: "https://medium.com/@mohammedsaket/microservices-mayhem-conquer-data-contract-chaos-1af743f5cd5c",
  },
  {
    id: "build-unbreakable-systems",
    title: "Build Unbreakable Systems: Event-Driven Architecture & Resilience",
    summary: "Mastering Microservices Orchestration: A Deep Dive for Tech Leads.",
    published: "Oct 2, 2025",
    href: "https://medium.com/@mohammedsaket/build-unbreakable-systems-event-driven-architecture-resilience-50e5a1baee32",
  },
  {
    id: "scale-your-ai",
    title: "Scale Your AI: Architecting Blazing-Fast Inference Systems",
    summary: "Mastering Microservices: Architecting for Resilience and Scalability.",
    published: "Oct 2, 2025",
    href: "https://medium.com/@mohammedsaket/scale-your-ai-architecting-blazing-fast-inference-systems-80916aef2257",
  },
  {
    id: "rocket-fuel-platform-engineering",
    title: "Rocket-Fuel Your Dev Velocity: The Platform Engineering Blueprint",
    summary: "Mastering Microservices Architecture: A Deep Dive for Senior Engineers.",
    published: "Oct 2, 2025",
    href: "https://medium.com/@mohammedsaket/rocket-fuel-your-dev-velocity-the-platform-engineering-blueprint-ecb718e4becd",
  },
  {
    id: "conquer-hyperscale",
    title: "Conquer Hyperscale: Building Resilient Event-Driven Architectures",
    summary: "Mastering Microservices: Architecting for Scalability and Resilience.",
    published: "Oct 2, 2025",
    href: "https://medium.com/@mohammedsaket/conquer-hyperscale-building-resilient-event-driven-architectures-e9b9f1a6d2bc",
  },
  {
    id: "mastering-idp",
    title: "Mastering IDP System Design: Scale & DX for Platform Engineers",
    summary:
      "As a seasoned system architect with years of experience building and deploying large-scale applications, I’ve witnessed firsthand the tradeoffs platform teams face.",
    published: "Sep 25, 2025",
    href: "https://medium.com/@mohammedsaket/mastering-idp-system-design-scale-dx-for-platform-engineers-98f972940894",
  },
  {
    id: "microservices-never-fail",
    title: "Microservices That NEVER Fail: Event-Driven Resilience",
    summary:
      "As a seasoned architect and developer with over a decade of experience building and scaling complex systems, I’ve seen resilience patterns that actually hold up in production.",
    published: "Sep 25, 2025",
    href: "https://medium.com/@mohammedsaket/microservices-that-never-fail-event-driven-resilience-b9739fc8ffe0",
  },
  {
    id: "blocknote-ai-editor",
    title: "🧠 Building an AI-Powered Rich Text Editor with BlockNote and React",
    summary:
      "In today’s digital landscape, content creation tools need to be more than just text editors — they must be intelligent, intuitive, and extensible.",
    published: "Apr 18, 2025",
    href: "https://medium.com/@mohammedsaket/building-an-ai-powered-rich-text-editor-with-blocknote-and-react-fdf059e7473e",
  },
  {
    id: "technical-debt-hidden-costs",
    title: "The Hidden Costs of Technical Debt and How to Tackle It Effectively",
    summary: "Introduction — framing debt as a delivery and product risk, with practical responses.",
    published: "Mar 9, 2025",
    href: "https://medium.com/@mohammedsaket/the-hidden-costs-of-technical-debt-and-how-to-tackle-it-effectively-101b32a6562e",
  },
  {
    id: "ai-role-software-engineering",
    title: "The Role of AI in Software Engineering: Transforming Development and Beyond",
    summary: "Introduction — how AI is changing the day-to-day craft of building software.",
    published: "Mar 9, 2025",
    href: "https://medium.com/@mohammedsaket/the-role-of-ai-in-software-engineering-transforming-development-and-beyond-0cb8302e638a",
  },
  {
    id: "it-systems-fail-scale",
    title: "Why IT Systems Fail to Scale — and 3 Design Patterns to Future-Proof Them",
    summary: "Why do 70% of IT systems fail to scale?",
    published: "Jan 26, 2025",
    href: "https://medium.com/@mohammedsaket/why-it-systems-fail-to-scale-and-3-design-patterns-to-future-proof-them-d7d1f5d9211b",
  },
  {
    id: "user-behaviour-ml",
    title:
      "Analyse user behaviour & optimise the user workflow using a machine learning algorithm",
    summary: "Introduction — applying ML to understand behaviour and tighten product workflows.",
    published: "Apr 16, 2019",
    href: "https://medium.com/@mohammedsaket/analyse-user-behaviour-optimise-the-user-workflow-using-a-machine-learning-algorithm-d538c068909c",
  },
  {
    id: "face-detection-expressions",
    title:
      "Face detection and facial expression play a vital role in different applications like online…",
    summary:
      "Face detection and facial expression play a vital role in different applications like online experiences and analytical pipelines.",
    published: "Jan 14, 2019",
    href: "https://medium.com/@mohammedsaket/face-detection-and-facial-expression-play-a-vital-role-in-different-applications-like-online-a79549cc59bc",
  },
];
