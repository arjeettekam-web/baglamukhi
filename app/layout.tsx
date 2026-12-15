import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { CONFIG, PUJAS } from "@/lib/content";
import "./globals.css";

const serif = Cormorant_Garamond({ variable: "--f-serif", subsets: ["latin"], weight: ["600", "700"] });
const sans = Inter({ variable: "--f-sans", subsets: ["latin"], weight: ["400", "500", "600"] });
const deva = Noto_Sans_Devanagari({ variable: "--f-deva", subsets: ["devanagari", "latin"], weight: ["500", "700"] });

const title = "माँ बगलामुखी हवन, नलखेड़ा – पं. ऋषभ शर्मा | Baglamukhi Havan Nalkheda";
const description =
  "नलखेड़ा (जिला आगर मालवा, म.प्र.) में माँ बगलामुखी हवन: सामान्य पूजा ₹2,100 (45 मिनट), विशेष पूजा ₹5,100 (1 घंटा, 21 जड़ी-बूटियाँ), महाविशेष पूजा ₹11,000 (2 घंटे, 36 जड़ी-बूटियाँ, सर्वबाधा निवारण)। अनुष्ठान हेतु कॉल करें: पं. ऋषभ शर्मा – 9179074823.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "hi_IN" },
};

export const viewport: Viewport = {
  themeColor: "#12040a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: CONFIG.pandit.en,
  jobTitle: "Purohit",
  telephone: CONFIG.phoneTel,
  address: { "@type": "PostalAddress", addressLocality: "Nalkheda", addressRegion: "Madhya Pradesh", streetAddress: "Maa Baglamukhi Mandir, Dist. Agar Malwa", addressCountry: "IN" },
  makesOffer: PUJAS.filter((p) => p.price).map((p) => ({
    "@type": "Offer",
    name: `${p.en} – Maa Baglamukhi Havan`,
    price: p.price,
    priceCurrency: "INR",
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hi" className={`${serif.variable} ${sans.variable} ${deva.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
