# MonDex website

The current MonDex marketing website at https://mondextcg.com, published using GitHub Pages.
Next.js static export and React, with no animation library: every scene moves on the
compositor (transform and opacity), driven by one scroll loop in `src/home/motion.ts`.
English is the default, with a German language switch.

## Home page

- `src/home/Home.tsx` composes the chapters; `Scenes.tsx` holds them, `Device.tsx` draws the
  iPhone and the MonDex screens in HTML (no screenshots), `copy.ts` holds every word.
- Scroll-linked parts read `--p` from their `[data-scene]`; loops run only while on screen;
  with Reduce Motion the page is still and complete (`motionScript.ts` decides before paint).
- `src/lib/app-store.ts` is the one place with the App Store link. Each link names its place on the site (`ct=web-…`), so App Store Connect → Analytics → Campaigns shows which button brought a download. Badges in `public/assets/badges/` are Apple's own artwork: never edit them. `public/assets/app-store-qr.svg` holds `https://apps.apple.com/app/id6808037045?pt=128891405&ct=web-qr&mt=8`.
- Smoothness check: `npm run build:pages`, serve `out/`, then `npm run qa:scroll -- http://127.0.0.1:<port>/ 4`
- Set logos (catalogue section): `node scripts/prepare-sets.mjs` fetches the chosen English and Japanese logos and the set counts from MonDex's API into `public/assets/sets/` and `src/home/sets.ts`
  (CPU throttled 4x, reports frames over 20 ms).

## Develop and publish

Use Node 22 or later. Run `npm ci`, then `npm run dev`.
Before publishing: `npm run lint`, `npm run build:pages`, `npm run verify:pages`.
Pushes to `main` build this directory and deploy `website/out/` using the repository’s root `.github/workflows/pages.yml`.
The existing custom domain is preserved. Previous `/de/` links redirect to the matching page in German.

## Invitations

Invitations are accepted on app.mondextcg.com. Older links (`mondextcg.com/i/<code>`) are sent there by `404.html` and `/i/`.

The legal and privacy pages retain the marked operator and retention placeholders from the source
material until the owner supplies those facts.

## Search (SEO)

- **Pages in both languages:** the home page (`/`, `/de/`) and four guides, each with a German URL of its own: `/pokemon-tcg-scanner/` ↔ `/de/pokemon-karten-scanner/`, `/pokemon-card-value/` ↔ `/de/pokemon-karten-wert/`, `/pokemon-card-collection-tracker/` ↔ `/de/pokemon-karten-sammlung/`, `/japanese-pokemon-card-scanner/` ↔ `/de/japanische-pokemon-karten-scannen/` (`src/lib/guides.ts`). They link each other with hreflang (`de`, `en`, `x-default`), in the page head and the sitemap. On these pages the URL decides the language; contact and legal pages exist once and switch in place.
- **Guides** (`src/lib/feature-content.ts`): title (~60 characters), description (~155), h1, sections and FAQ per language. Value searches are far larger than scanner searches (DE "pokemon karten wert" ~70× "pokemon karten scanner", Google Trends, Oct 2026), hence the value guide.
- **Structured data** (`src/lib/structured-data.ts`): Organization, WebSite, MobileApplication (free download and both Plus prices as shown on the page), FAQPage on the home page; WebPage + BreadcrumbList + FAQPage on guides. Only facts the page shows; no ratings until the App Store has real ones.
- `lang="de"` is written into German pages by `scripts/prepare-pages.mjs` (the root layout renders `en`); old German URLs redirect to their German page.
- Link previews: `public/og.jpg`, `public/og-de.jpg` (`node scripts/make-og.mjs` with a static server on `out/`).
- After each deploy the workflow sends the sitemap's URLs to IndexNow (Bing, and the AI search tools built on it). Google reads the sitemap through Search Console (URL-prefix property, verified by the meta tag in `src/app/layout.tsx`).
- No superlatives we cannot prove (German UWG) and no competitor names.
