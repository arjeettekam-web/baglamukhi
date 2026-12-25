import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Noto_Sans_Devanagari } from "next/font/google";
import type { ReactNode } from "react";
import { CONFIG, SEO, SITE_URL, type Lang } from "@/lib/content";
import "@/app/globals.css";

const serif = Cormorant_Garamond({ variable: "--f-serif", subsets: ["latin"], weight: ["600", "700"] });
const sans = Inter({ variable: "--f-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const deva = Noto_Sans_Devanagari({ variable: "--f-deva", subsets: ["devanagari", "latin"], weight: ["500", "700"] });

/** Shared by both root layouts; page titles, canonicals and share data come from pageMeta(). */
export const baseMetadata: Metadata = {
  // Origin only: file-based metadata (share images) already carries the GitHub Pages base path.
  metadataBase: new URL(new URL(SITE_URL).origin),
  keywords: SEO.keywords,
  applicationName: "Baglamukhi Havan Nalkheda",
  authors: [{ name: CONFIG.pandit.en }],
  creator: CONFIG.pandit.en,
  category: "religion",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: true },
  verification: SEO.googleVerification ? { google: SEO.googleVerification } : undefined,
  other: { "geo.region": "IN-MP", "geo.placename": "Nalkheda, Agar Malwa, Madhya Pradesh" },
};

export const baseViewport: Viewport = {
  themeColor: "#12040a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Each language has its own root layout so <html lang> is right in the static HTML. */
export default function Root({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${serif.variable} ${sans.variable} ${deva.variable}`}>
      <body>{children}</body>
    </html>
  );
}
