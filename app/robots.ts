import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

// Note: crawlers only read robots.txt at the domain root. On a GitHub Pages project site
// (user.github.io/repo/) this file is served under /repo/ and acts only once a custom domain is set.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: SITE_URL + "/sitemap.xml",
  };
}
