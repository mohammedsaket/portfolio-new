"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

type Action = {
  label: string;
  href: string;
  hint?: string;
};

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const actions = useMemo<Action[]>(
    () => [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Projects", href: "/projects#case-studies" },
      {
        label: "Flagship · Apple dashboards",
        href: "/projects/apple-enterprise-dashboard-systems",
        hint: "case study",
      },
      {
        label: "AI productivity platform · Presto",
        href: "/projects/ai-productivity-platform",
        hint: "case study",
      },
      {
        label: "Scry AI modernization",
        href: "/projects/scry-ai-platform-revamp",
        hint: "case study",
      },
      { label: "Blog roadmap", href: "/blog" },
      { label: "Résumé", href: "/resume" },
      { label: "Contact", href: "/contact" },
    ],
    [],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const perform = useCallback(
    (href: string) => {
      router.push(href);
      setOpen(false);
    },
    [router],
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="command-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="mx-auto mt-[8vh] w-full max-w-lg rounded-xl border border-white/[0.08] bg-[#050816]/95 px-3 shadow-2xl shadow-indigo-500/15 sm:mt-[12vh] sm:px-0">
        <div className="border-b border-white/[0.06] px-4 py-3">
          <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            Navigate
          </div>
          <div id="command-title" className="text-sm font-medium text-zinc-100">
            Jump to a page or case study
          </div>
        </div>
        <ul className="max-h-[min(60vh,420px)] overflow-y-auto py-2">
          {actions.map((action) => (
            <li key={action.href + action.label}>
              <button
                type="button"
                onClick={() => perform(action.href)}
                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm text-zinc-200 hover:bg-white/[0.04]"
              >
                <span>{action.label}</span>
                {action.hint ? (
                  <span className="text-xs text-zinc-500">{action.hint}</span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
        <div className="border-t border-white/[0.06] px-4 py-3 text-[11px] text-zinc-500">
          Select an item or{" "}
          <Link href="/projects" className="text-indigo-300 hover:text-white">
            browse projects
          </Link>
          . Esc closes.
        </div>
      </div>
    </div>
  );
}
