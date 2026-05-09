import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";
import { showcaseProjects } from "@/content/project-showcase";

export function FeaturedProjectsSection() {
  const spotlight = showcaseProjects.map((project) => ({
    title: project.title,
    description: project.description,
    role: project.role,
    skills: project.skills,
    href: "/projects",
  }));

  return (
    <section id="projects" className="section-gradient-alt px-4 py-16 sm:px-5 sm:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Featured work"
          title="Evidence through case studies—not template screenshots"
          description="Each engagement includes business context, what I personally owned, the technical hurdles, decisive solutions, and the measured impact recruiters and founders crave."
        />
        <Link
          href="/projects"
          className=" inline-flex text-sm font-semibold text-indigo-200 hover:text-white"
        >
          View all projects →
        </Link>
        <div className="mt-10">
          <StaggerTestimonials items={spotlight} className="w-full border border-white/7" />
        </div>

      </div>
    </section>
  );
}
