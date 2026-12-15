import type { NextConfig } from "next";

// GitHub Pages serves a project site from /<repo-name>. The deploy workflow
// passes that prefix in BASE_PATH; locally it is empty.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export: no Node server is needed, so it can be hosted on GitHub Pages.
  // (cacheComponents / partialPrefetching are not supported with output: "export".)
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    // Absolute site URL for canonical links, sitemap and social previews (set by the deploy workflow).
    NEXT_PUBLIC_SITE_URL: process.env.SITE_URL ?? "",
    // Google Search Console "HTML tag" verification code (optional repo variable).
    NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: process.env.GOOGLE_SITE_VERIFICATION ?? "",
  },
};

export default nextConfig;
