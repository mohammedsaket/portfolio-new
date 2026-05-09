import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/projects";
import { getSiteUrl } from "@/lib/site-url";

const STATIC_PATHS = ["/", "/about", "/projects", "/blog", "/resume", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  const entries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${base}${path === "/" ? "/" : path}`,
    lastModified: now,
    changeFrequency: path === "/" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/projects" ? 0.95 : 0.8,
  }));

  caseStudies.forEach((study) => {
    entries.push({
      url: `${base}/projects/${study.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  });

  return entries;
}
