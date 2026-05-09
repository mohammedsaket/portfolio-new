import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-medium text-zinc-500">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">
        This page doesn&apos;t exist.
      </h1>
      <Link
        href="/"
        className="mt-8 text-sm font-semibold text-indigo-200 underline-offset-4 hover:text-white"
      >
        Back to {siteConfig.name}
      </Link>
    </main>
  );
}
