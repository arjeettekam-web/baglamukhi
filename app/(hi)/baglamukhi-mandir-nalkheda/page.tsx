import Guide from "@/components/Guide";
import { guideBySlug } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const guide = guideBySlug("baglamukhi-mandir-nalkheda");

export const metadata = pageMeta("hi", guide.slug, guide.hi.title, guide.hi.description);

export default function Page() {
  return <Guide lang="hi" guide={guide} />;
}
