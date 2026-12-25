import type { Metadata } from "next";
import { CONFIG, GALLERY, PUJAS, SEO, SITE_URL, T, type Lang } from "./content";
import type { Guide } from "./guides";

/** Site-relative path of a page. slug "" is the home page. */
export const pagePath = (lang: Lang, slug = "") => `${lang === "en" ? "/en" : ""}/${slug ? slug + "/" : ""}`;
export const pageUrl = (lang: Lang, slug = "") => SITE_URL + pagePath(lang, slug);
/** hreflang map: tells Google the Hindi and English URLs are the same page. */
export const languages = (slug = "") => ({ hi: pageUrl("hi", slug), en: pageUrl("en", slug), "x-default": pageUrl("hi", slug) });

export function pageMeta(lang: Lang, slug: string, title: string, description: string): Metadata {
  const url = pageUrl(lang, slug);
  const image = { url: SITE_URL + "/opengraph-image.jpg", alt: "Maa Baglamukhi Havan, Nalkheda" };
  return {
    title,
    description,
    alternates: { canonical: url, languages: languages(slug) },
    openGraph: {
      type: slug ? "article" : "website",
      url,
      siteName: lang === "hi" ? "माँ बगलामुखी हवन, नलखेड़ा" : "Baglamukhi Havan Nalkheda",
      title,
      description,
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      alternateLocale: [lang === "hi" ? "en_IN" : "hi_IN"],
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/* ---------- Structured data ---------- */
const root = SITE_URL + "/";
const address = {
  "@type": "PostalAddress",
  streetAddress: "Maa Baglamukhi Mandir",
  addressLocality: "Nalkheda",
  addressRegion: "Madhya Pradesh",
  addressCountry: "IN",
};
const temple = {
  "@type": "HinduTemple",
  "@id": root + "#temple",
  name: "Maa Baglamukhi Mandir, Nalkheda (माँ बगलामुखी मंदिर, नलखेड़ा)",
  address,
  hasMap: CONFIG.mapsUrl,
};
const pandit = {
  "@type": "Person",
  "@id": root + "#pandit",
  name: CONFIG.pandit.en,
  alternateName: CONFIG.pandit.hi,
  jobTitle: "Purohit",
  telephone: CONFIG.phoneTel,
  workLocation: { "@id": root + "#temple" },
  address,
  knowsLanguage: ["hi", "en"],
};
const website = {
  "@type": "WebSite",
  "@id": root + "#website",
  url: root,
  name: "माँ बगलामुखी हवन, नलखेड़ा – पं. ऋषभ शर्मा",
  alternateName: "Baglamukhi Havan Nalkheda",
  inLanguage: ["hi-IN", "en-IN"],
  publisher: { "@id": root + "#pandit" },
};
const faqPage = (url: string, faq: readonly (readonly [string, string] | readonly string[])[]) => ({
  "@type": "FAQPage",
  "@id": url + "#faq",
  mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
const imageUrl = (i: number) => SITE_URL + GALLERY[i].src;

export function homeJsonLd(lang: Lang) {
  const url = pageUrl(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: SEO[lang].title,
        description: SEO[lang].description,
        isPartOf: { "@id": root + "#website" },
        about: { "@id": root + "#temple" },
        primaryImageOfPage: imageUrl(0),
        inLanguage: `${lang}-IN`,
      },
      temple,
      pandit,
      ...PUJAS.map((p) => ({
        "@type": "Service",
        "@id": `${root}#${p.id}`,
        name: `${p.hi} (${p.en}) – माँ बगलामुखी हवन, नलखेड़ा`,
        serviceType: "Baglamukhi Havan / Puja",
        description: p.desc[lang],
        provider: { "@id": root + "#pandit" },
        areaServed: [{ "@type": "City", name: "Nalkheda" }, { "@type": "Country", name: "India" }],
        ...(p.price
          ? { offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url } }
          : {}),
      })),
      faqPage(url, T[lang].faq),
    ],
  };
}

export function guideJsonLd(lang: Lang, g: Guide) {
  const url = pageUrl(lang, g.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      temple,
      pandit,
      {
        "@type": "Article",
        "@id": url + "#article",
        mainEntityOfPage: url,
        headline: g[lang].h1,
        description: g[lang].description,
        image: imageUrl(g.image),
        inLanguage: `${lang}-IN`,
        publisher: { "@id": root + "#pandit" },
        isPartOf: { "@id": root + "#website" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: T[lang].heroH, item: pageUrl(lang) },
          { "@type": "ListItem", position: 2, name: g[lang].h1, item: url },
        ],
      },
      faqPage(url, g[lang].faq),
    ],
  };
}
