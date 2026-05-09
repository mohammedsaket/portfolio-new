import { SectionHeading } from "@/components/ui/section-heading";
import { mediumPosts } from "@/content/medium-posts";
import { getMediumUrl, siteConfig } from "@/config/site";
import { buildPageMeta } from "@/lib/page-meta";

const medium = getMediumUrl();

export const metadata = buildPageMeta({
  title: "Writing on Medium",
  description: `Articles by ${siteConfig.name} on frontend craft, system design, AI-assisted delivery, and interviews—hosted on Medium.`,
  pathname: "/blog",
  keywords: [
    "Medium",
    "frontend",
    "JavaScript",
    "system design",
    "AI engineering",
    "technical writing",
  ],
});

export default function BlogPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-5 sm:py-24">
      <SectionHeading
        eyebrow="Writing"
        title="Articles on Medium"
        description="Teasers below mirror your Medium library. Stories with a direct link open that article; others send readers to your profile until you add `href` in `src/content/medium-posts.ts`."
      />

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href={medium}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center rounded-full bg-white px-8 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
        >
          All posts on Medium →
        </a>
        <span className="text-sm text-zinc-500">@mohammedsaket</span>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {mediumPosts.map((post) => {
          const href = post.href ?? medium;
          const hasDirectLink = Boolean(post.href);
          return (
            <article
              key={post.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/2 p-6 transition-colors hover:border-white/20"
            >
              {post.published ? (
                <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  {post.published}
                </p>
              ) : null}
              <h2 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-zinc-100">
                {post.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{post.summary}</p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex text-sm font-semibold text-indigo-200 hover:text-white"
              >
                {hasDirectLink ? "Read article →" : "Open on Medium →"}
              </a>
            </article>
          );
        })}
      </div>
    </main>
  );
}
