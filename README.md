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
