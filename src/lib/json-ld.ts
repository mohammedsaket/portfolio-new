import { getSameAsProfiles, siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";

/** Plain JSON-LD object for homepage (Person + WebSite + WebPage @graph). */
export function buildHomeJsonLd(): Record<string, unknown> {
  const base = getSiteUrl();
  const fullName = `${siteConfig.person.givenName} ${siteConfig.person.familyName}`;
  const imagePath =
    siteConfig.person.imagePath || "/opengraph-image";
  const imageUrl = imagePath.startsWith("http")
    ? imagePath
    : `${base}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en-US",
        publisher: { "@id": `${base}/#person` },
      },
      {
        "@type": "WebPage",
        "@id": `${base}/#webpage`,
        url: `${base}/`,
        name: siteConfig.title,
        description: siteConfig.description,
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#person` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${base}/opengraph-image`,
        },
      },
      {
        "@type": "Person",
        "@id": `${base}/#person`,
        name: fullName,
        givenName: siteConfig.person.givenName,
        familyName: siteConfig.person.familyName,
        jobTitle: siteConfig.person.jobTitle,
        url: base,
        image: imageUrl,
        sameAs: getSameAsProfiles(),
      },
    ],
  };
}
