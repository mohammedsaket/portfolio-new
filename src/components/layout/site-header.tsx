"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { brandLogoSrc, siteConfig } from "@/config/site";

/** Below header strip; fixed children must not live inside `backdrop-blur` header (they’d be clipped). */
const DRAWER_TOP = "calc(4.25rem + env(safe-area-inset-top, 0px))";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/resume", label: "Résumé" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const panelId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
    return;
  }, [mobileOpen]);

  const mobileDrawer =
    mounted && mobileOpen
      ? createPortal(
          <>
            <button
              type="button"
              aria-label="Close menu"
              className="fixed inset-x-0 bottom-0 z-100 bg-black/70 backdrop-blur-[2px] md:hidden"
              style={{ top: DRAWER_TOP }}
              onClick={() => setMobileOpen(false)}
            />
            <div
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="fixed inset-x-0 bottom-0 z-110 flex flex-col bg-[#030712]/98 shadow-[0_-12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden"
              style={{ top: DRAWER_TOP }}
            >
              <nav
                aria-label="Primary"
                className="flex flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain px-4 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
              >
                {NAV.map((item) => {
                  const active =
                    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                        active ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5 hover:text-white"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </>,
          document.body,
        )
      : null;

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-[#030712]/80 backdrop-blur-xl supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4">
        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center gap-2 rounded-lg outline-offset-4 focus-visible:outline focus-visible:outline-indigo-500/60 sm:gap-3 md:flex-initial"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src={brandLogoSrc}
            alt={`${siteConfig.name} — home`}
            width={200}
            height={56}
            priority
            className="h-8 w-auto max-h-9 shrink-0 object-contain object-left brightness-[1.08] sm:h-9"
          />
          <span className="hidden flex-col text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500 min-[420px]:flex">
            <span className="truncate">{siteConfig.roleTitleShort}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 text-sm text-zinc-400 md:flex lg:gap-6">
          {NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 transition-colors hover:text-zinc-100 ${
                  active ? "text-zinc-100" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:gap-4">
          <p className="hidden text-[11px] text-zinc-500 lg:block">
            <kbd className="rounded border border-white/10 bg-white/5 px-1 py-px font-mono">⌘</kbd>
            <kbd className="ml-1 rounded border border-white/10 bg-white/5 px-1 py-px font-mono">K</kbd>
            <span className="ml-2">Command</span>
          </p>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200 transition hover:border-white/20 hover:bg-white/10 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls={panelId}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {mobileDrawer}
    </header>
  );
}
