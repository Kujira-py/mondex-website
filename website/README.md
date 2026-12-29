# MonDex website

The current MonDex marketing website at https://mondextcg.com, published using GitHub Pages.
Next.js static export and React, with no animation library: every scene moves on the
compositor (transform and opacity); `src/home/motion.ts` only switches scenes on while they are on screen.
English is the default, with a German language switch.

## Home page

- `src/home/Home.tsx` puts the sections together. One file per section in `src/home/sections/`
  (`Hero.tsx` + `hero.css`, then Scanner, Pokedex, Prices, Catalogue, Move, Plus, Faq, Final);
  `sections/shared.tsx` holds what they share (`css()`, `Heading`, `Holo`, `PauseButton`).
- `src/home/copy.ts` holds every word, English and German.
- `art/` holds the card pictures in full size (not published); the page uses the 300 and 460 px versions in `public/assets/`.
- The app is shown in real screenshots: `public/assets/app/<name>-<de|en>.webp`, 804 px wide,
  iPhone proportions. Replace a file under the same name to update it. The first screen's
  `home-<de|en>` also exists as AVIF; make it again after replacing the WebP (`verify:pages` checks it):
  `node -e "for (const l of ['de','en']) require('sharp')('public/assets/app/home-'+l+'.webp').avif({quality:65,effort:9,chromaSubsampling:'4:4:4'}).toFile('public/assets/app/home-'+l+'.avif')"`
- `src/home/motion.ts`: `data-reveal` (appears once), `data-play` (loops run only while on screen),
  `data-tilt`, `data-paused`. A scene that moves for more than five seconds carries a `PauseButton`;
  they all switch together. With Reduce Motion or without JavaScript every scene is still and complete.
- Write CSS animations as single properties or name the keyframes: a shorthand without a name is
  built as `animation: none` (`verify:pages` checks this).
- `src/lib/app-store.ts` is the one place with the App Store link. Each link names its place on the
  site (`ct=web-…`), so App Store Connect → Analytics → Campaigns shows which button brought a download.
  Badges in `public/assets/badges/` are Apple's own artwork: never edit them.
  `public/assets/app-store-qr.svg` holds `https://apps.apple.com/app/id6808037045?pt=128891405&ct=web-qr&mt=8`.
- Set logos (catalogue section): `node scripts/prepare-sets.mjs` fetches the chosen English and Japanese
  logos and the set counts from MonDex's API into `public/assets/sets/` and `src/home/sets.ts`.
- Smoothness check: `npm run build:pages`, serve `out/`, then `npm run qa:scroll -- http://127.0.0.1:<port>/ 4`
  (CPU throttled 4x, reports frames over 20 ms).
- Where the card and Pokémon pictures come from is listed in `docs/assets/`.

## Where visitors come from

Add `?from=…` to a link to the site (`https://mondextcg.com/de/?from=tiktok`): lower-case letters,
digits and hyphens, at most 20 characters. The App Store button the visitor uses then reports
`web-hero-tiktok`. The value stays in the page's memory (no cookie, no storage) and is carried to
other pages of the site. Apple allows 30 characters for a campaign name, so a long `from` shortens
the part that names the button; App Store Connect shows a campaign after five downloads. The QR code
and Safari's banner do not carry it.

## Android

`src/components/AndroidList.tsx` shows Android visitors an email field instead of the App Store
badge. It posts to `POST https://api.mondextcg.com/api/v1/waitlist` (`platform: "android"`); the API
accepts it from mondextcg.com only, so on a local server the form reports a failure. In tests,
always intercept the request (`page.route`).

## Develop and publish

Use Node 22 or later. Run `npm ci`, then `npm run dev`.
Before publishing: `npm run lint`, `npm run build:pages`, `npm run verify:pages`.
Pushes to `main` build this directory and deploy `website/out/` using the repository’s root `.github/workflows/pages.yml`.
The existing custom domain is preserved. Previous `/de/` links redirect to the matching page in German.

## Invitations

Invitations are accepted on app.mondextcg.com. Older links (`mondextcg.com/i/<code>`) are sent there by `404.html` and `/i/`.

## Search (SEO)

- **Pages in both languages:** the home page (`/`, `/de/`) and the guides, each with a German URL of its own: `/pokemon-tcg-scanner/` ↔ `/de/pokemon-karten-scanner/`, `/pokemon-card-value/` ↔ `/de/pokemon-karten-wert/`, `/pokemon-card-collection-tracker/` ↔ `/de/pokemon-karten-sammlung/`, `/japanese-pokemon-card-scanner/` ↔ `/de/japanische-pokemon-karten-scannen/`, `/identify-pokemon-card/` ↔ `/de/pokemon-karte-bestimmen/`, `/1st-edition-shadowless-unlimited/` ↔ `/de/pokemon-1-edition-shadowless-unlimited/`, `/fake-pokemon-cards/` ↔ `/de/gefaelschte-pokemon-karten-erkennen/` (`src/lib/guides.ts`). They link each other with hreflang (`de`, `en`, `x-default`), in the page head and the sitemap. On these pages the URL decides the language; contact and legal pages have a German address under `/de/` too.
- **Guides** (`src/lib/feature-content.ts`, `src/lib/guides/`): title (~60 characters), description (~155), h1, sections and FAQ per language.
- **Structured data** (`src/lib/structured-data.ts`): Organization, WebSite, MobileApplication (free download and both Plus prices as shown on the page), FAQPage on the home page; WebPage + BreadcrumbList + FAQPage on guides. Only facts the page shows; no ratings until the App Store has real ones.
- `lang="de"` is written into German pages by `scripts/prepare-pages.mjs` (the root layout renders `en`); old German URLs redirect to their German page.
- Link previews and `public/favicon.ico`: `node scripts/make-og.mjs` (needs Google Chrome). Networks keep a preview for a while; their debugging tools fetch it again.
- **Sitemap** (`src/app/sitemap.ts`): the home pages and guides. Contact and legal pages are left out: people reach them from every page, and nobody searches for them. `<lastmod>` appears only for pages with a known date in `CHANGED`.
- **Old addresses:** `scripts/redirects.mjs` writes forwarding pages for addresses of the earlier website (`/en/…`, the binder page, `/privacy/` …).
- `public/llms.txt`: a few facts and links for AI tools; keep it in step with the pages.
- After each deploy the workflow sends the sitemap's URLs to IndexNow (Bing, and the AI search tools built on it). Google reads the sitemap through Search Console (URL-prefix property, verified by the meta tag in `src/app/layout.tsx`).
- No superlatives and no names of other collecting apps.
