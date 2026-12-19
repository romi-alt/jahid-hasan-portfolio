import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jahid Hasan — Academic portfolio",
    short_name: "Jahid Hasan",
    start_url: "/",
    display: "browser",
    background_color: "#f5f7f1",
    theme_color: "#0b2416",
    icons: [{ src: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
  };
}
