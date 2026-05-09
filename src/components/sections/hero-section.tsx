import Link from "next/link";
import { AnimatedPortfolioHeroLead } from "@/components/ui/animated-hero";
import { HeroSplinePanel } from "@/components/sections/hero-spline-panel";
import { siteConfig } from "@/config/site";
import { hero, heroRotatingPhrases } from "@/content/home";

function heroLinkClass(variant: (typeof hero.primaryCtas)[number]["variant"]) {
  if (variant === "primary") {
    return "bg-zinc-100 text-zinc-950 hover:bg-white";
  }
  if (variant === "secondary") {
    return "border border-white/15 bg-white/5 text-zinc-50 hover:bg-white/10";
  }
  return "border border-transparent px-6 text-zinc-300 hover:text-white";
}

export function HeroSection() {
  return (
    <section
      id="top"
      className="section-gradient relative overflow-hidden"
    >
      <HeroSplinePanel />

      {/* Soft top glow — sits above spline, below copy */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[min(420px,50vh)] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(129,140,248,0.22),transparent_55%)] opacity-90" />

      {/*
        Let pointer events reach the Spline backdrop on the right: the grid stacks above z-0
        visually, but an empty right column would otherwise swallow all clicks. Isolate hits to
        the copy column only.
      */}
      <div className="pointer-events-none relative z-10 mx-auto grid min-h-[100dvh] w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-8 sm:gap-12 sm:px-5 sm:pb-12 sm:pt-12 lg:grid-cols-2 lg:gap-10 lg:pb-0 lg:pt-0">
        {/* Left: primary narrative + animated name / rotating roles */}
        <div className="pointer-events-auto relative max-w-2xl lg:pr-4">
          <AnimatedPortfolioHeroLead
            name={siteConfig.name}
            rotatingPhrases={heroRotatingPhrases}
            eyebrow={siteConfig.roleTitle}
            headline={hero.headline}
          />

          <div className="mt-10 flex flex-wrap gap-4">
            {hero.primaryCtas.map((cta) => {
              const padded =
                "inline-flex h-11 items-center justify-center rounded-full px-7 text-sm font-medium transition-colors " +
                heroLinkClass(cta.variant);

              if (cta.href.endsWith(".pdf")) {
                return (
                  <a
                    key={cta.label}
                    href={cta.href}
                    download="Mohammed_Saket_Resume.pdf"
                    className={padded}
                  >
                    {cta.label}
                  </a>
                );
              }

              return (
                <Link key={cta.label} href={cta.href} className={padded}>
                  {cta.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {hero.metrics.map((m) => (
              <span
                key={m}
                className="rounded-full border border-white/[0.08] bg-zinc-950/40 px-3 py-1 text-xs text-zinc-300 backdrop-blur-sm"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Right: visual breathing room — Spline renders in the backdrop on lg+ */}
        <div className="hidden min-h-[min(440px,calc(100vh-240px))] lg:block" />
      </div>
    </section>
  );
}
