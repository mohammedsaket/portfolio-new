import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutPreview } from "@/content/home";

export function AboutPreviewSection() {
  return (
    <section id={aboutPreview.id} className="section-gradient-alt px-4 py-16 sm:px-5 sm:py-20">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <SectionHeading eyebrow={aboutPreview.eyebrow} title={aboutPreview.title} />
        <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-zinc-400">
          {aboutPreview.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <Link
          href={aboutPreview.linkHref}
          className="inline-flex text-sm font-medium text-indigo-200 hover:text-white"
        >
          {aboutPreview.linkLabel} →
        </Link>
      </div>
    </section>
  );
}
