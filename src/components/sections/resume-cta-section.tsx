import Link from "next/link";
import { resumeCta } from "@/content/home";

export function ResumeCtaSection() {
  return (
    <section id={resumeCta.id} className="section-gradient-alt px-5 py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 rounded-[32px] border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">
            {resumeCta.eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white">
            {resumeCta.title}
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400">{resumeCta.body}</p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <Link
            href={resumeCta.primaryHref}
            className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100"
          >
            View online résumé
          </Link>
          <a
            href={resumeCta.secondaryHref}
            download
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/20 px-6 text-sm font-semibold text-zinc-100 hover:bg-white/5"
          >
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
