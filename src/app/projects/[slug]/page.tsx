import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getProjectBySlug } from "@/content/projects";
import { siteConfig } from "@/config/site";
import { buildPageMeta } from "@/lib/page-meta";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getProjectBySlug(slug);

  if (!study) return {};

  return buildPageMeta({
    title: study.title,
    description: study.seoDescription,
    pathname: `/projects/${study.slug}`,
    keywords: study.keywords,
  });
}

function NarrativeSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">{eyebrow}</p>
      <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h2>
      <div className="text-sm leading-relaxed text-zinc-400">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-300">
      {items.map((item, index) => (
        <li key={`${index}-${item.slice(0, 24)}`}>{item}</li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getProjectBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:gap-14 sm:px-5 sm:py-20 lg:flex-row">
      <aside className="lg:w-[280px] lg:sticky lg:top-28 lg:self-start">
        <Link href="/projects" className="text-xs uppercase tracking-[0.32em] text-indigo-200">
          ← All projects
        </Link>
        <p className="mt-4 text-[11px] uppercase tracking-[0.32em] text-zinc-500">
          Case study · {study.company}
        </p>
        <h1 className="mt-6 text-pretty text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-[2rem] lg:leading-tight">
          {study.title}
        </h1>
        <p className="mt-4 text-xs uppercase tracking-[0.32em] text-zinc-500">{study.period}</p>
        <p className="mt-8 text-[13px] leading-relaxed text-zinc-400">
          Narrated by <span className="text-zinc-100">{siteConfig.name}</span> —{" "}
          {siteConfig.roleTitle}.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {study.stack.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/[0.08] px-3 py-0.5 text-xs text-zinc-300"
            >
              {chip}
            </span>
          ))}
        </div>
      </aside>

      <article className="flex-1 space-y-14">
        <NarrativeSection eyebrow="Executive summary" title="Context in one breath">
          <p>{study.tagline}</p>
        </NarrativeSection>

        <NarrativeSection eyebrow="Business problem" title="What friction existed?">
          <p>{study.problem}</p>
        </NarrativeSection>

        <NarrativeSection eyebrow="My mandate" title="What I owned">
          <p>{study.role}</p>
        </NarrativeSection>

        <NarrativeSection eyebrow="Technical challenges" title="Where complexity concentrated">
          <BulletList items={study.challenges} />
        </NarrativeSection>

        <NarrativeSection eyebrow="Solutions" title="How we moved the bar">
          <BulletList items={study.solutions} />
        </NarrativeSection>

        <NarrativeSection eyebrow="Impact" title="What changed for the organization">
          <BulletList items={study.impact} />
        </NarrativeSection>
      </article>
    </main>
  );
}
