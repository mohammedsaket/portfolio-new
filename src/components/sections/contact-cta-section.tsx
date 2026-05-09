import Link from "next/link";
import {
  getCalendlyUrl,
  getGitHubUrl,
  getLinkedInUrl,
  siteConfig,
} from "@/config/site";
import { contactCta } from "@/content/home";

export function ContactCtaSection() {
  const linkedIn = getLinkedInUrl();
  const github = getGitHubUrl();
  const calendly = getCalendlyUrl();

  return (
    <section id={contactCta.id} className="section-gradient px-4 py-20 sm:px-5 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500">
            {contactCta.eyebrow}
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {contactCta.title}
          </h2>
          <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">{contactCta.subtitle}</p>
          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              className="inline-flex h-11 w-full min-w-0 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100 sm:w-auto sm:px-8"
              href={`mailto:${siteConfig.contact.email}`}
            >
              <span className="truncate sm:max-w-none">
                <span className="sm:hidden">Email me</span>
                <span className="hidden sm:inline">Email {siteConfig.contact.email}</span>
              </span>
            </a>
            <a
              className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/20 px-6 text-sm font-semibold text-zinc-100 hover:bg-white/5 sm:w-auto sm:px-8"
              href={`tel:${siteConfig.contact.phoneTel}`}
            >
              Call · {siteConfig.contact.phoneDisplay}
            </a>
          </div>
          <Link
            href="/contact"
            className="inline-flex pt-6 text-sm font-semibold text-indigo-200 hover:text-white"
          >
            Expanded contact workspace →
          </Link>
        </div>

        <aside className="space-y-4 rounded-[28px] border border-white/8 bg-white/2 p-6 text-sm">
          <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">Links</p>
          <Link className="block text-indigo-200 hover:text-white" href="/resume">
            Résumé page
          </Link>
          <a
            className="block text-indigo-200 hover:text-white"
            href={linkedIn}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn profile
          </a>
          {github ? (
            <a
              className="block text-indigo-200 hover:text-white"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub profile
            </a>
          ) : (
            <p className="text-xs text-zinc-500">
              Set <code>NEXT_PUBLIC_GITHUB_URL</code> to expose GitHub publicly.
            </p>
          )}
          {calendly ? (
            <a
              className="block text-indigo-200 hover:text-white"
              href={calendly}
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule via Calendly
            </a>
          ) : (
            <p className="text-xs text-zinc-500">
              Optional: add NEXT_PUBLIC_CALENDLY_URL when your booking link is ready.
            </p>
          )}
          <div className="border-t border-white/5 pt-4 text-xs uppercase tracking-[0.25em] text-zinc-500">
            Availability
          </div>
          <p className="text-sm text-zinc-300">{siteConfig.contact.availability}</p>
          <p className="text-xs text-zinc-500">{siteConfig.contact.location}</p>
        </aside>
      </div>
    </section>
  );
}
