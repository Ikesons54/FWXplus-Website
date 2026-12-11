import type { Metadata } from "next";
import { site } from "@/config/site";

// Per-page metadata, so a shared link shows that page's own title, description and address
// instead of the homepage's. The social images are the site-wide ones in src/app.
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.brand}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: site.name,
      type: "website",
      locale: "en_GB",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${site.brand} | ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/twitter-image.png"],
    },
  };
}
