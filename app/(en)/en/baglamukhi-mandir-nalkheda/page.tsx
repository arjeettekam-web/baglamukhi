import Guide from "@/components/Guide";
import { guideBySlug } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const guide = guideBySlug("baglamukhi-mandir-nalkheda");

export const metadata = pageMeta("en", guide.slug, guide.en.title, guide.en.description);

export default function Page() {
  return <Guide lang="en" guide={guide} />;
}
