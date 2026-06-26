import Link from "next/link";
import { ProjectsGallerySection } from "@/components/projects/projects-gallery-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { caseStudies } from "@/content/projects";
import { siteConfig } from "@/config/site";
import { buildPageMeta } from "@/lib/page-meta";

export const metadata = buildPageMeta({
  title: "Projects & case studies",
  description: `Case studies from ${siteConfig.name}: Apple enterprise dashboards, AI productivity platforms, and Scry AI modernization—covering architecture, auth, and measurable impact.`,
  pathname: "/projects",
  keywords: [
    "case studies",
    "enterprise dashboards",
    "AI productivity",
    "Next.js architecture",
  ],
});

export default function ProjectsPage() {
  return (
    <main className="flex flex-col">
      <ProjectsGallerySection />

      <section className="section-gradient-alt px-4 py-16 sm:px-5 sm:py-20">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeading
            eyebrow="Featured work"
            title="Selected programs with rigor—not decoration"
            description="Each artifact below follows the narrative founders and stakeholders care about: what problem existed, how execution changed outcomes, and what shipped."
          />

          <div id="case-studies" className="mt-12 space-y-8">
            {caseStudies.map((study) => (
              <article
                key={study.slug}
                className={`rounded-3xl border border-white/[0.06] bg-white/[0.02] p-5 sm:rounded-[32px] sm:p-8 ${
                  study.flagship ? "ring-1 ring-white/15" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-zinc-500">
                  <span>{study.period}</span>
                  {study.flagship ? (
                    <span className="rounded-full border border-emerald-400/35 px-3 py-0.5 font-semibold text-emerald-200">
                      flagship
                    </span>
                  ) : null}
                </div>
                <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl space-y-4">
                    <p className="text-sm text-indigo-200">{study.company}</p>
                    <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {study.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-400">{study.tagline}</p>
                    <div className="flex flex-wrap gap-2">
                      {study.stack.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-white/[0.08] px-3 py-0.5 text-xs text-zinc-300"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="lg:w-[240px]">
                    <Link
                      href={`/projects/${study.slug}`}
                      className="inline-flex w-full justify-center rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
                    >
                      Open case study →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
