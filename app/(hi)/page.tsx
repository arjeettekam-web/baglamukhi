import JsonLd from "@/components/JsonLd";
import Site from "@/components/Site";
import { SEO } from "@/lib/content";
import { homeJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("hi", "", SEO.hi.title, SEO.hi.description);

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd("hi")} />
      <Site lang="hi" />
    </>
  );
}
