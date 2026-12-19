import type { MetadataRoute } from "next";
import { projects } from "@/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const routes = ["/", "/research/", "/publications/", "/experience/", "/education/", "/recognition/", "/photography/", "/about/", "/cv/", "/contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return []; // no placeholder domains in staging builds
  return [
    ...routes.map((r) => ({ url: `${SITE_URL}${r}`, changeFrequency: "monthly" as const, priority: r === "/" ? 1 : 0.7 })),
    ...projects.map((p) => ({ url: `${SITE_URL}/research/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
