import type { Metadata } from "next";
import { site } from "./content";
import { siteUrl } from "./site-url";

const shareImage = {
  url: `${siteUrl}/opengraph-image.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `${site.name} — ${site.tagline}`,
};

export function pageMetadata(
  { title, description, path }: { title: string; description: string; path: string },
  socialTitle = `${title} · ${site.name}`,
): Metadata {
  const url = new URL(path, siteUrl).href;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "es_VE",
      siteName: site.name,
      url,
      title: socialTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
  };
}
