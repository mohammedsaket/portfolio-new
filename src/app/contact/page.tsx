import {
  getCalendlyUrl,
  getGitHubUrl,
  getLinkedInUrl,
  siteConfig,
} from "@/config/site";
import { buildPageMeta } from "@/lib/page-meta";

export const metadata = buildPageMeta({
  title: "Contact",
  description: `Contact ${siteConfig.name} for senior frontend engagements, lead roles, or consultations—${siteConfig.contact.email} · ${siteConfig.contact.phoneDisplay}.`,
  pathname: "/contact",
});

export default function ContactPage() {
  const linkedIn = getLinkedInUrl();
  const github = getGitHubUrl();
  const calendly = getCalendlyUrl();

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-12 px-4 py-16 sm:px-5 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="min-w-0 space-y-6">
        <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">Contact</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Let’s talk about what you’re building
        </h1>
        <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
          Share context on the product, team topology, and timelines. I collaborate with founders,
          product pods, and enterprise programs across time zones.
        </p>
        <dl className="space-y-6 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-[0.32em] text-zinc-500">Email</dt>
            <dd className="mt-2">
              <a className="text-indigo-200 hover:text-white" href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.32em] text-zinc-500">Phone / WhatsApp-friendly</dt>
            <dd className="mt-2">
              <a className="text-indigo-200 hover:text-white" href={`tel:${siteConfig.contact.phoneTel}`}>
                {siteConfig.contact.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.32em] text-zinc-500">Location & working style</dt>
            <dd className="mt-2 text-zinc-300">{siteConfig.contact.location}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.32em] text-zinc-500">Availability focus</dt>
            <dd className="mt-2 text-zinc-300">{siteConfig.contact.availability}</dd>
          </div>
        </dl>
      </section>

      <aside className="space-y-6 rounded-3xl border border-white/6 bg-white/3 p-6 text-sm text-zinc-300 sm:rounded-[32px] sm:p-8">
        <h2 className="text-sm font-semibold text-white">Links & scheduling</h2>
        <div className="space-y-4">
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
          ) : null}
          {calendly ? (
            <a
              className="block text-indigo-200 hover:text-white"
              href={calendly}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book via Calendly
            </a>
          ) : (
            <p className="text-xs text-zinc-500">
              Add <code className="rounded bg-white/10 px-1 py-0.5">NEXT_PUBLIC_CALENDLY_URL</code> to surface a booking link automatically.
            </p>
          )}
        </div>
        <div className="border-t border-white/5 pt-6 text-xs text-zinc-500">
          Need a formal packet? Start on the{" "}
          <a className="text-indigo-200 hover:text-white" href="/resume">
            résumé page
          </a>{" "}
          or download the PDF for stakeholders.
        </div>
      </aside>
    </main>
  );
}
