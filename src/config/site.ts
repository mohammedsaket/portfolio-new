/**
 * Portfolio identity & SEO primitives. Tune social URLs via env where noted.
 */

const stripTrailingSlash = (u: string) => u.replace(/\/$/, "");

export function getLinkedInUrl(): string {
  return stripTrailingSlash(
    process.env.NEXT_PUBLIC_LINKEDIN_URL ??
      "https://www.linkedin.com/in/mohammed-saket/",
  );
}

export function getGitHubUrl(): string {
  return stripTrailingSlash(
    process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/mohammedsaket",
  );
}

export function getCalendlyUrl(): string {
  return stripTrailingSlash(
    process.env.NEXT_PUBLIC_CALENDLY_URL ??
      "https://cal.com/mohammed-saket-d4virq/work-with-me",
  );
}

export function getMediumUrl(): string {
  return stripTrailingSlash(
    process.env.NEXT_PUBLIC_MEDIUM_URL ?? "https://medium.com/@mohammedsaket",
  );
}

/** Served from `public/Mohammed-Saket-Resume.pdf`. */
export const resumePdfPath = "/Mohammed-Saket-Resume.pdf";

/** Wordmark / logo in `public/` (case-sensitive on Linux: `Logo.png`). */
export const brandLogoSrc = "/logo.svg";

export function getSameAsProfiles(): string[] {
  return [getLinkedInUrl(), getGitHubUrl(), getMediumUrl()].filter(Boolean);
}

export const siteConfig = {
  name: "Mohammed Saket",
  /** Primary positioning line for `<title>` and OG when pages omit overrides */
  title:
    "Mohammed Saket — Senior Frontend Engineer · Product-focused UI Architect",
  /** ~155 chars — aligns with positioning + target keywords */
  description:
    "Senior Frontend Engineer and product-focused UI architect with 6+ years building scalable SaaS and enterprise platforms. React, Next.js, TypeScript, AI workflows, dashboards, and frontend leadership.",
  locale: "en_US",
  twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE ?? "",
  /** Positioning headline */
  roleTitle: "Senior Frontend Engineer · Product-focused UI Architect",
  roleTitleShort: "Senior Frontend Engineer",
  contact: {
    email: "mohammedsaket1@gmail.com",
    phoneDisplay: "+91 9784282637",
    phoneTel: "+919784282637",
    location: "Pune, India · Remote / international",
    availability:
      "Open to senior / lead roles, contracts, and founding engineer opportunities",
  },
  person: {
    givenName: "Mohammed",
    familyName: "Saket",
    jobTitle: "Senior Frontend Engineer",
    /** JSON-LD Person.image (same asset as header logo) */
    imagePath: brandLogoSrc,
  },
  seoKeywords: [
    "Senior Frontend Engineer",
    "Lead Frontend Engineer",
    "Frontend Architect",
    "React Developer",
    "Next.js Developer",
    "TypeScript Engineer",
    "SaaS Frontend Engineer",
    "Enterprise Frontend Developer",
    "Product Engineer",
    "AI Frontend Engineer",
    "scalable frontend architecture",
    "frontend performance optimization",
    "enterprise dashboards",
    "design systems",
    "frontend leadership",
  ],
};
