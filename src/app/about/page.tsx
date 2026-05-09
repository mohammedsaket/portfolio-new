import { SectionHeading } from "@/components/ui/section-heading";
import { aboutPage } from "@/content/about-page";
import { siteConfig } from "@/config/site";
import { buildPageMeta } from "@/lib/page-meta";

export const metadata = buildPageMeta({
  title: "About — Product-focused frontend leadership",
  description: `${siteConfig.name} blends React, Next.js, and TypeScript craft with Apple, Presto Labs, and Scry AI programs—translating enterprise constraints into scalable UX systems.`,
  pathname: "/about",
  keywords: [
    "frontend leadership",
    "enterprise UX",
    "AI workflow design",
    "mentorship",
  ],
});

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-5 sm:py-20">
      <SectionHeading
        eyebrow="About"
        title={aboutPage.title}
        description={aboutPage.subtitle}
      />
      <div className="mt-10 space-y-6 text-lg leading-relaxed text-zinc-400">
        {aboutPage.body.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </div>
      <div className="mt-12 rounded-3xl border border-white/[0.06] bg-white/[0.02] p-6">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-200">
          Focus lenses
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-zinc-400">
          {aboutPage.focusAreas.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
