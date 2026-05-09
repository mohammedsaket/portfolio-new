import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";

const baseOgImage = [{ url: "/opengraph-image" as const, width: 1200, height: 630 }];

export function buildPageMeta(input: {
  title: string;
  description: string;
  pathname: string;
  keywords?: string[];
}): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${input.pathname.startsWith("/") ? input.pathname : `/${input.pathname}`}`;

  return {
    title: input.title,
    description: input.description,
    keywords: [...siteConfig.seoKeywords, ...(input.keywords ?? [])],
    openGraph: {
      title: input.title,
      description: input.description,
      url,
      images: baseOgImage,
      type: "website",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: ["/opengraph-image"],
      ...(siteConfig.twitterHandle && {
        creator: siteConfig.twitterHandle.startsWith("@")
          ? siteConfig.twitterHandle
          : `@${siteConfig.twitterHandle}`,
      }),
    },
    alternates: {
      canonical: input.pathname.startsWith("/") ? input.pathname : `/${input.pathname}`,
    },
  };
}
