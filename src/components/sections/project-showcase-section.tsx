"use client";

import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import { showcaseProjects } from "@/content/project-showcase";

const projectTestimonials = showcaseProjects.map((project) => ({
  quote: `${project.description} Skills: ${project.skills.join(" · ")}.`,
  name: project.title,
  designation: project.role,
  src: project.images[0] || "",
}));

export function ProjectShowcaseSection() {
  return (
    <section id="project-showcase" className="section-gradient px-5 py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Project showcase"
          title="Real product snapshots and shipped experiences"
          description="A visual walk-through of AI products, SaaS systems, and design-system work from recent engagements."
        />

        <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.015] p-4 md:p-8">
          <CircularTestimonials
            testimonials={projectTestimonials}
            autoplay
            colors={{
              name: "#f8fafc",
              designation: "#a1a1aa",
              testimony: "#d4d4d8",
              arrowBackground: "#111827",
              arrowForeground: "#f3f4f6",
              arrowHoverBackground: "#2563eb",
            }}
            fontSizes={{
              name: "1.55rem",
              designation: "0.82rem",
              quote: "1rem",
            }}
          />
        </div>

        <p className="mt-4 text-xs text-zinc-500">
          If any local media path is missing, fallback imagery is displayed automatically.
        </p>
      </div>
    </section>
  );
}
