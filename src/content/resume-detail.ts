/** Structured résumé data for `/resume` page — experience mirrors `experience-timeline.ts` (homepage). */

import { experienceTimeline } from "@/content/experience-timeline";

/** Same roles & bullets as the homepage Career timeline — edit narrative only in `experience-timeline.ts`. */
export const experience = experienceTimeline.map((entry) => ({
  organization: entry.company,
  location: entry.location,
  role: entry.role,
  period: entry.title,
  highlights: entry.achievements,
}));

export const education = {
  school: "JECRC University, Jaipur",
  degree: "B.Tech Computer Science · Cumulative GPA 9.14 / 10",
  period: "Jul 2016 — Jul 2020",
};

export const certificates = [
  "The Complete Prompt Engineering for AI Bootcamp · Udemy",
  "Project Management Foundations: Schedules · PMI · LinkedIn Learning",
  "Become a React Developer Learning Path · LinkedIn Learning",
  "Applied Data Science with Python Specialization · University of Michigan · Coursera",
  "Machine Learning · Stanford · Coursera",
  "SQL for Data Science · UC Davis · Coursera",
  "Databases and SQL for Data Science · IBM · Coursera",
];

export const skillGroups = [
  {
    title: "Frontend development",
    items:
      "React.js, Next.js, TypeScript, JavaScript (ES6+), Redux, HTML5, CSS3, SASS, LESS, Tailwind CSS, Webpack, Babel, responsive design, accessibility (WCAG), performance, Core Web Vitals, Lighthouse, bundle optimization, lazy loading, code splitting",
  },
  {
    title: "Backend & APIs",
    items:
      "Python, Flask, REST, Node.js (basic), JWT, OAuth 2.0, SAML, SSO integrations, API authentication, data shaping",
  },
  {
    title: "Architecture & leadership",
    items:
      "Scalable frontend architecture, modular components, micro-frontends, mentorship, stakeholder communication, agile delivery, roadmap collaboration",
  },
  {
    title: "Quality & toolchain",
    items:
      "Git, CI/CD (Jenkins, GitHub Actions), Storybook, ESLint, Jest, React Testing Library, code reviews, unit testing",
  },
];
