import type { MetadataRoute } from "next";
import { GALLERY, SITE_URL } from "@/lib/content";
import { GUIDES } from "@/lib/guides";
import { languages, pageUrl } from "@/lib/seo";

export const dynamic = "force-static";

// No lastModified: a build-time date on every page is inaccurate, and Google ignores dates it can't trust.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { slug: "", images: GALLERY.filter((g) => g.type === "image") },
    ...GUIDES.map((g) => ({ slug: g.slug, images: [GALLERY[g.image]] })),
  ];
  return pages.flatMap(({ slug, images }) =>
    (["hi", "en"] as const).map((lang) => ({
      url: pageUrl(lang, slug),
      alternates: { languages: languages(slug) },
      images: images.map((g) => SITE_URL + g.src),
    })),
  );
}
