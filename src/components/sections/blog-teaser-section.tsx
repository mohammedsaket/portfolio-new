import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { blogTeaser } from "@/content/home";
import { getMediumUrl } from "@/config/site";

export function BlogTeaserSection() {
  const medium = getMediumUrl();

  return (
    <section className="section-gradient-alt px-4 py-16 sm:px-5 sm:py-20">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <SectionHeading
          eyebrow="Insights"
          title="Technical writing on Medium"
          description="Long-form posts stay on Medium for canonical URLs and discovery. This site highlights themes I write about—teasers and topic map live on the blog page."
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <a
            href={medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100 sm:w-auto"
          >
            Read on Medium →
          </a>
          <Link
            href="/blog"
            className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/20 px-8 text-sm font-semibold text-zinc-100 hover:bg-white/5 sm:w-auto"
          >
            Teasers & topics →
          </Link>
        </div>
      </div>
    </section>
  );
}
