import type { NextConfig } from "next";

/**
 * Static export: `next build` writes a complete static site to `out/`.
 * Deployable to Vercel, Netlify, Cloudflare Pages, GitHub Pages or any web server.
 * Images are pre-optimised by scripts/optimize-images, so the runtime optimiser is not needed.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
