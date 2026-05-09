import Image from "next/image";
import Link from "next/link";
import {
  brandLogoSrc,
  getCalendlyUrl,
  getGitHubUrl,
  getLinkedInUrl,
  getMediumUrl,
  resumePdfPath,
  siteConfig,
} from "@/config/site";

export function SiteFooter() {
  const linkedIn = getLinkedInUrl();
  const github = getGitHubUrl();
  const calendly = getCalendlyUrl();
  const medium = getMediumUrl();

  return (
    <footer className="mt-auto border-t border-white/6 bg-black/20 px-4 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-sm text-zinc-500 sm:px-5">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="inline-flex items-center rounded-md outline-offset-4 focus-visible:outline focus-visible:outline-indigo-500/50">
            <Image
              src={brandLogoSrc}
              alt={`${siteConfig.name} — home`}
              width={160}
              height={44}
              className="mb-4 h-8 w-auto max-h-9 object-contain object-left opacity-95"
            />
          </Link>
          <p className="mt-2 max-w-sm text-[13px] leading-relaxed">
            {siteConfig.roleTitle}. Building humane, scalable interfaces for SaaS &
            enterprises.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-[13px]">
            <a className="hover:text-white" href={`mailto:${siteConfig.contact.email}`}>
              Email
            </a>
            <a className="hover:text-white" href={resumePdfPath}>
              Résumé PDF
            </a>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[13px]">
          <a
            className="hover:text-white"
            href={linkedIn}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          {github ? (
            <a
              className="hover:text-white"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          ) : null}
          {calendly ? (
            <a
              className="hover:text-white"
              href={calendly}
              target="_blank"
              rel="noopener noreferrer"
            >
              Calendly
            </a>
          ) : null}
          <a
            className="hover:text-white"
            href={medium}
            target="_blank"
            rel="noopener noreferrer"
          >
            Medium
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 w-full max-w-6xl text-xs text-zinc-600">
        © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js &
        purposeful restraint.
      </p>
    </footer>
  );
}
