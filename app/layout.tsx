import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { CONFIG, GALLERY, PUJAS, SEO, SITE_URL, T } from "@/lib/content";
import "./globals.css";

const serif = Cormorant_Garamond({ variable: "--f-serif", subsets: ["latin"], weight: ["600", "700"] });
const sans = Inter({ variable: "--f-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const deva = Noto_Sans_Devanagari({ variable: "--f-deva", subsets: ["devanagari", "latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  // Origin only: file-based metadata (share images) already carries the GitHub Pages base path.
  metadataBase: new URL(new URL(SITE_URL).origin),
  title: SEO.title,
  description: SEO.description,
  keywords: SEO.keywords,
  applicationName: "Baglamukhi Havan Nalkheda",
  authors: [{ name: CONFIG.pandit.en }],
  creator: CONFIG.pandit.en,
  category: "religion",
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    type: "website",
    url: SITE_URL + "/",
    siteName: "माँ बगलामुखी हवन, नलखेड़ा",
    title: SEO.title,
    description: SEO.description,
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
  },
  twitter: { card: "summary_large_image", title: SEO.title, description: SEO.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: true },
  verification: SEO.googleVerification ? { google: SEO.googleVerification } : undefined,
  other: { "geo.region": "IN-MP", "geo.placename": "Nalkheda, Agar Malwa, Madhya Pradesh" },
};

export const viewport: Viewport = {
  themeColor: "#12040a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const url = SITE_URL + "/";
const address = {
  "@type": "PostalAddress",
  streetAddress: "Maa Baglamukhi Mandir",
  addressLocality: "Nalkheda",
  addressRegion: "Madhya Pradesh",
  addressCountry: "IN",
};
const temple = {
  "@type": "HinduTemple",
  "@id": url + "#temple",
  name: "Maa Baglamukhi Mandir, Nalkheda (माँ बगलामुखी मंदिर, नलखेड़ा)",
  address,
  hasMap: CONFIG.mapsUrl,
};
const pandit = {
  "@type": "Person",
  "@id": url + "#pandit",
  name: CONFIG.pandit.en,
  alternateName: CONFIG.pandit.hi,
  jobTitle: "Purohit",
  telephone: CONFIG.phoneTel,
  workLocation: { "@id": url + "#temple" },
  address,
  knowsLanguage: ["hi", "en"],
};
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": url + "#website",
      url,
      name: "माँ बगलामुखी हवन, नलखेड़ा – पं. ऋषभ शर्मा",
      alternateName: "Baglamukhi Havan Nalkheda",
      inLanguage: ["hi-IN", "en-IN"],
      publisher: { "@id": url + "#pandit" },
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: SEO.title,
      description: SEO.description,
      isPartOf: { "@id": url + "#website" },
      about: { "@id": url + "#temple" },
      primaryImageOfPage: url + GALLERY[0].src.replace(/^\//, ""),
      inLanguage: "hi-IN",
    },
    temple,
    pandit,
    ...PUJAS.map((p) => ({
      "@type": "Service",
      "@id": `${url}#${p.id}`,
      name: `${p.hi} (${p.en}) – माँ बगलामुखी हवन, नलखेड़ा`,
      serviceType: "Baglamukhi Havan / Puja",
      description: `${p.desc.hi} ${p.desc.en}`,
      provider: { "@id": url + "#pandit" },
      areaServed: [{ "@type": "City", name: "Nalkheda" }, { "@type": "Country", name: "India" }],
      ...(p.price
        ? { offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url } }
        : {}),
    })),
    {
      "@type": "FAQPage",
      "@id": url + "#faq",
      mainEntity: T.hi.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hi" className={`${serif.variable} ${sans.variable} ${deva.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
