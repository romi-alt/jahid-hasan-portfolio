import type { Metadata } from "next";
import { ALLOW_INDEXING, SITE_URL, absoluteUrl } from "./site";
import { profile } from "@/content/profile";

type Args = { title: string; description: string; path: string; image?: string; type?: "website" | "profile" | "article" };

export function pageMetadata({ title, description, path, image = "/og/og-default.png", type = "website" }: Args): Metadata {
  return {
    title,
    description,
    alternates: SITE_URL ? { canonical: path } : undefined,
    robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      type,
      url: absoluteUrl(path),
      siteName: `${profile.name} — Academic portfolio`,
      locale: "en_GB",
      images: [{ url: image, width: 1200, height: 630, alt: `${profile.name}, ${profile.identity}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    ...(SITE_URL ? { item: `${SITE_URL}${it.path}` } : {}),
  })),
});
