import JsonLd from "@/components/JsonLd";
import Site from "@/components/Site";
import { SEO } from "@/lib/content";
import { homeJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("en", "", SEO.en.title, SEO.en.description);

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd("en")} />
      <Site lang="en" />
    </>
  );
}
