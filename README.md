# माँ बगलामुखी हवन, नलखेड़ा – पं. ऋषभ शर्मा

Booking site for Maa Baglamukhi havan at Nalkheda (M.P.), built with Next.js (static export) and Three.js. Bookings go to WhatsApp / phone: +91 91790 74823.

## Edit content

All text, prices and contact details live in [`lib/content.ts`](lib/content.ts) (Hindi and English).
To add photos or videos, put them in `public/gallery/` and add them to the `GALLERY` list, e.g.
`{ type: "video", src: "/gallery/aarti.mp4", poster: "/gallery/aarti.jpg", en: "Aarti", hi: "आरती" }` (poster optional; keep videos short and under ~20 MB).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy

Every push to `main` builds and deploys to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

## SEO

- Pages, each in Hindi and English (`/en/…`): home, `maa-baglamukhi` (about the goddess) and `baglamukhi-mandir-nalkheda` (temple visitor guide). Guide text lives in [`lib/guides.ts`](lib/guides.ts).
- Home title and description: `SEO` in [`lib/content.ts`](lib/content.ts). Canonicals, hreflang and JSON-LD: [`lib/seo.ts`](lib/seo.ts).
- To add a guide: add an entry to `GUIDES`, then copy an existing guide `page.tsx` under both `app/(hi)/` and `app/(en)/en/`. The sitemap and links update themselves.
- If prices, timings or phone numbers change, update both `lib/content.ts` and `lib/guides.ts`.
- The site URL comes from GitHub Pages automatically (`SITE_URL` in the workflow). Keep **Settings → Pages → Enforce HTTPS** on.
- Google Search Console: add a URL-prefix property, choose **HTML tag**, and put the long code (or the whole tag) into repo **Settings → Secrets and variables → Actions → Variables** as `GOOGLE_SITE_VERIFICATION`. Re-run the deploy, verify, then submit `sitemap.xml`. Values that are not a real code are ignored.
