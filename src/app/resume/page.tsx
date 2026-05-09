import Link from "next/link";
import { certificates, education, experience, skillGroups } from "@/content/resume-detail";
import { resumePdfPath, siteConfig } from "@/config/site";
import { buildPageMeta } from "@/lib/page-meta";

export const metadata = buildPageMeta({
  title: "Résumé — experience, skills, certifications",
  description: `${siteConfig.name} · ${siteConfig.person.jobTitle} résumé overview: Apple-adjacent dashboards, AI productivity leadership, Scry AI modernization, and full technical stack depth.`,
  pathname: "/resume",
  keywords: ["ATS resume", "Mohammed Saket CV", "frontend engineer resume"],
});

export default function ResumePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-5 sm:py-24">
      <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">Résumé</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{siteConfig.name}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-zinc-400">
            {siteConfig.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a
              className="rounded-full bg-white px-5 py-2 font-semibold text-zinc-950"
              href={resumePdfPath}
              download="Mohammed_Saket_Resume.pdf"
            >
              Download PDF
            </a>
            <a
              className="rounded-full border border-white/20 px-5 py-2 font-semibold text-zinc-50"
              href={`mailto:${siteConfig.contact.email}`}
            >
              Email
            </a>
            <a
              className="rounded-full border border-white/20 px-5 py-2 font-semibold text-zinc-50"
              href={`tel:${siteConfig.contact.phoneTel}`}
            >
              Call
            </a>
          </div>
        </div>
        <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-zinc-400">
          <p>{siteConfig.contact.location}</p>
          <p className="mt-2">{siteConfig.contact.availability}</p>
          <Link href="/contact" className="mt-4 inline-flex text-indigo-200 hover:text-white">
            Contact workspace →
          </Link>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.32em] text-zinc-400">
          Experience
        </h2>
        <div className="mt-6 space-y-8">
          {experience.map((job) => (
            <article
              key={`${job.organization}-${job.period}-${job.role}`}
              className="rounded-3xl border border-white/5 bg-white/[0.02] p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-white">{job.organization}</h3>
                <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">{job.period}</p>
              </div>
              <p className="text-sm text-indigo-200">
                {job.role} · {job.location}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-12 md:grid-cols-2">
        <article>
          <h2 className="text-sm font-semibold uppercase tracking-[0.32em] text-zinc-400">
            Education
          </h2>
          <div className="mt-4 rounded-3xl border border-white/5 bg-white/[0.02] p-5 text-sm leading-relaxed text-zinc-400">
            <p className="text-lg font-semibold text-white">{education.school}</p>
            <p className="mt-2">{education.degree}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.32em] text-zinc-500">{education.period}</p>
          </div>
        </article>
        <article>
          <h2 className="text-sm font-semibold uppercase tracking-[0.32em] text-zinc-400">
            Certifications
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            {certificates.map((c) => (
              <li key={c} className="rounded-xl border border-white/5 bg-white/[0.015] px-4 py-3">
                {c}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.32em] text-zinc-400">
          Skills snapshot
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.title} className="rounded-3xl border border-white/5 bg-white/[0.02] p-5">
              <h3 className="text-sm font-semibold text-white">{group.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{group.items}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
