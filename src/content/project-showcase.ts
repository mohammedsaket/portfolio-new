export type ShowcaseProject = {
  title: string;
  description: string;
  role: string;
  images: string[];
  skills: string[];
  liveUrl?: string;
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    title: "BuildZero",
    description:
      "A SaaS idea validation platform for indie founders to evaluate ideas before writing code. Provides curated idea libraries, validation reports with demand and competition analysis, a daily high-quality idea pick, and founder tools—copy generators, positioning aids, and market calculators—so users can decide what's worth building in minutes, not weeks.",
    role: "Founder",
    liveUrl: "https://buildzero.studio/",
    images: [
      "/assets/project8/File1.png",
      "/assets/project8/File2.png",
      "/assets/project8/File3.png",
      "/assets/project8/File4.png",
      "/assets/project8/File5.png",
      "/assets/project8/File6.png",
    ],
    skills: ["Next.js", "React", "TypeScript", "SaaS", "AI"],
  },
  {
    title: "Best AI Agents",
    description:
      "A curated AI agent directory that researches, compares, and ranks the best AI agents every day across coding, research, design, marketing, automation, finance, and productivity. Features editorial reviews with pros and cons, side-by-side comparisons, daily top-10 rankings, and trending discovery—helping users find verified agents backed by hands-on evaluation.",
    role: "Founder",
    liveUrl: "https://best-ai-agents-five.vercel.app/",
    images: [
      "/assets/project9/File1.png",
      "/assets/project9/File2.png",
      "/assets/project9/File3.png",
      "/assets/project9/File4.png",
      "/assets/project9/File5.png",
      "/assets/project9/File6.png",
    ],
    skills: ["Next.js", "React", "TypeScript", "AI", "SEO"],
  },
  {
    title: "AI-Powered Voice Sales Assistant",
    description:
      "Built an interactive AI-powered sales assistant with a conversational avatar, enabling users to speak directly with the agent. Implemented real-time transcript display, dynamic action modals (meeting booking, form submission), and a smooth user experience using React, TypeScript, and modern UI libraries. Enhanced conversion through a seamless front-end flow.",
    role: "Senior Front-End Engineer",
    images: [
      "/assets/project1/File1.png",
      "/assets/project1/File2.png",
      "/assets/project1/File3.png",
      "/assets/project1/File4.png",
      "/assets/project1/File5.png",
    ],
    skills: [
      "React",
      "TypeScript",
      "Front-End Development",
      "JavaScript",
      "ElevenLabs",
    ],
  },
  {
    title: "SaaS Platform to Create and Manage AI Agents",
    description:
      "A React-based business portal for creating and managing AI sales agents that handle customer interactions and lead generation. Built with React 18 + TypeScript + Refine Framework + Ant Design, featuring Redux Toolkit + React Query for state management, Firebase for auth, Stripe for payments, and 11Labs for voice AI.",
    role: "Senior Front-End Engineer | UI Architect",
    images: [
      "/assets/project2/File1.png",
      "/assets/project2/File2.png",
      "/assets/project2/File3.png",
      "/assets/project2/File4.png",
    ],
    skills: ["React", "Ant", "SaaS Development", "TypeScript"],
  },
  {
    title: "Presto - AI-Powered Workspace Collaboration Platform",
    description:
      "A comprehensive AI-powered workspace collaboration platform that enables teams to work faster and collaborate better. Features intelligent workspace management, AI assistants, document collaboration, and team coordination. Built with React 18.2.0, Redux 5.0.0 with Redux Saga, Tailwind CSS, BlockNote editor with AI integration, Auth0, and Stripe integration.",
    role: "Principal Frontend Engineer",
    images: [
      "/assets/project3/File1.png",
      "/assets/project3/File2.png",
      "/assets/project3/Video1.mov",
    ],
    skills: ["React", "Redux", "Stripe", "Auth0", "Tailwind CSS"],
  },
  {
    title: "Presto Design System",
    description:
      "A comprehensive React-based component library built with TypeScript and Tailwind CSS, featuring 60+ reusable UI components for modern web applications. Provides a complete set of interactive elements including buttons, forms, navigation, charts, models, and specialized components for AI-powered applications like assistant inputs and payment systems.",
    role: "Principal Frontend Engineer",
    images: ["/assets/project4/File1.png"],
    skills: ["Storybook", "Tailwind CSS", "React", "TypeScript"],
  },
  {
    title: "Lex Litigator (MVP)",
    description:
      "A legal technology platform MVP built to streamline litigation workflows and case management. Developed with React, TypeScript, and modern UI patterns to deliver a fast, intuitive experience for legal professionals.",
    role: "Tech Lead / Front-End Engineer",
    images: [      "/assets/project5/File1.png",
      "/assets/project5/File2.png",
      "/assets/project5/File3.png",
      "/assets/project5/Video1.mov",],
    skills: ["React", "TypeScript", "MVP Development", "Legal Tech"],
  },
  {
    title: "ZatcaX – Invoicing SaaS Platform",
    description:
      "A SaaS platform for managing invoicing and payments for businesses. Built with React, TypeScript, and modern UI libraries.",
    role: "Founder",
    images: [
      "/assets/project6/File1.png",
      "/assets/project6/File2.png",
      "/assets/project6/File3.png",
      "/assets/project6/File4.png",
      "/assets/project6/Video1.mov",
      "/assets/project7/File1.png",
      "/assets/project7/File2.png",
      "/assets/project7/File3.png",
      "/assets/project7/File4.png",
      "/assets/project7/Video1.mov",
    ],
    skills: ["React", "TypeScript", "SaaS Development", "Invoicing", "Payments", "Analytics UI"],
  },
];
