/**
 * Canonical work history for homepage timeline & `/resume` (via `resume-detail.ts`).
 * Logo files: `src/assets/` — wired in `timeline.tsx`.
 */

export type ExperienceTimelineAccent = "indigo" | "sky" | "amber" | "violet";

export type ExperienceLogoKey = "scry" | "presto" | "tcs" | "eventos";

export type ExperienceTimelineEntry = {
  title: string;
  company: string;
  role: string;
  location: string;
  initials: string;
  accent: ExperienceTimelineAccent;
  logoKey: ExperienceLogoKey;
  achievements: string[];
};

export const experienceTimeline: ExperienceTimelineEntry[] = [
  {
    title: "Apr 2025 — Present",
    company: "Scry AI",
    role: "Senior Frontend Engineer",
    location: "Pune, IN",
    initials: "S",
    accent: "indigo",
    logoKey: "scry",
    achievements: [
      "Led the end-to-end frontend revamp of the core platform, redesigning the user experience and modernizing the application architecture to support improved usability, onboarding, and customer adoption.",
      "Worked closely with product and design stakeholders from the ideation phase, contributing to workflow design, feature planning, UX improvements, and implementation strategy using Figma and collaborative design reviews.",
      "Delivered scalable frontend systems using React, Next.js, TypeScript, and modular component architecture, improving maintainability and accelerating feature delivery across teams.",
      "Owned critical UI modules and cross-functional frontend initiatives, ensuring delivery quality, accessibility compliance, responsive behavior, and performance optimization across production environments.",
      "Implemented secure authentication workflows including SSO, OAuth 2.0, SAML, and JWT-based session handling to support enterprise customer requirements.",
      "Mentored engineers, reviewed frontend architecture decisions, and contributed to engineering standards focused on scalability, consistency, and long-term product maintainability.",
    ],
  },
  {
    title: "Oct 2024 — Apr 2025",
    company: "Presto Labs",
    role: "Principal Full-Stack Engineer",
    location: "Remote",
    initials: "P",
    accent: "sky",
    logoKey: "presto",
    achievements: [
      "Led frontend architecture and product execution for an AI-powered productivity and knowledge management platform, owning the user experience from ideation to production rollout.",
      "Collaborated closely with founders, product stakeholders, and design teams to define workflows, improve usability, and shape platform capabilities based on customer usage patterns and operational requirements.",
      "Designed scalable frontend systems using React, Next.js, TypeScript, and Storybook, enabling consistent UI delivery across rapidly evolving product modules.",
      "Built AI-assisted workflows and contextual interfaces that streamlined task management, document interaction, and team collaboration experiences.",
      "Developed rich-text editing, hierarchical workspace management, permissions, and productivity features focused on improving user engagement and operational efficiency.",
      "Introduced reusable component standards, frontend architecture guidelines, and delivery processes that improved development velocity and reduced UI inconsistencies across teams.",
    ],
  },
  {
    title: "May 2023 — Oct 2024",
    company: "Tata Consultancy Services",
    role: "Technical Project Lead at Apple (Contract — Onsite)",
    location: "London, UK",
    initials: "T",
    accent: "amber",
    logoKey: "tcs",
    achievements: [
      "Led three concurrent dashboard projects, managing a cross-functional team of 10 developers and implementing a centralized insights module that reduced development time by 70% and integration time by 90%.",
      "Defined frontend architecture standards, enforced code quality best practices with ESLint, CI/CD pipelines, and automated testing, and mentored junior developers to ensure consistent delivery of enterprise-grade UIs.",
      "Delivered client-facing projects on-site, achieving 70% cost reduction through innovative architectural solutions and ensuring timely delivery using Agile methodologies.",
    ],
  },
  {
    title: "Jul 2020 — May 2023",
    company: "Tata Consultancy Services",
    role: "Lead Software Developer at Apple (Contract)",
    location: "Noida, IN",
    initials: "T",
    accent: "amber",
    logoKey: "tcs",
    achievements: [
      "Developed and deployed customer-facing web applications, including sales analytics dashboards, AI-powered chatbot interfaces, and insights modules using React.js, D3.js, HighCharts, and the MERN stack, boosting customer engagement by 20%.",
      "Built reusable component libraries, implemented responsive layouts, ensured cross-browser compatibility, and created POC applications to streamline development and enhance user experience.",
      "Provided post-launch production support, resolving over 1,000 bugs and issues while leveraging modern technologies such as TypeScript, CSS3, and Webpack to deliver scalable, high-performance solutions.",
    ],
  },
  {
    title: "Jan 2020 — Jun 2020",
    company: "Eventos Hub",
    role: "Software Developer",
    location: "Jaipur, IN",
    initials: "E",
    accent: "violet",
    logoKey: "eventos",
    achievements: [
      "Collaborated with the Backend team using Python to develop RESTful Web APIs for user authentication and data management.",
      "Engineered an asynchronous RESTful Web API with 10+ image filters, RabbitMQ integration, image/video compression, and storage functionalities.",
      "Contributed to the front-end team using React Native to conceptualize, design, and build Android and iOS mobile applications for client projects.",
    ],
  },
];
