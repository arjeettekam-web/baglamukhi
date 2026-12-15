import type { MetadataRoute } from "next";
import { GALLERY, SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = SITE_URL + "/";
  return [
    {
      url,
      lastModified: new Date(), // build time
      changeFrequency: "weekly",
      priority: 1,
      images: GALLERY.filter((g) => g.type === "image").map((g) => url + g.src.replace(/^\//, "")),
    },
  ];
}
