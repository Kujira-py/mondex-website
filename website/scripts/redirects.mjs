// Small forwarding pages for addresses of the earlier website, so old links and
// search results still arrive. Run after prepare-pages.mjs (npm run build:pages).
// An address that is a real page is left alone.
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export const OLD_PATHS = {
  // English once lived under /en/.
  en: '/?lang=en',
  'en/pokemon-tcg-scanner': '/pokemon-tcg-scanner/',
  'en/pokemon-card-collection-tracker': '/pokemon-card-collection-tracker/',
  'en/digital-pokemon-card-binder': '/pokemon-card-collection-tracker/',
  'en/kontakt': '/kontakt/?lang=en',
  'en/datenschutz': '/datenschutz/?lang=en',
  'en/impressum': '/impressum/?lang=en',
  // The binder page is part of the collection page now.
  'digital-pokemon-card-binder': '/pokemon-card-collection-tracker/',
  'de/digital-pokemon-card-binder': '/de/pokemon-karten-sammlung/',
  // English words people try.
  privacy: '/datenschutz/?lang=en',
  imprint: '/impressum/?lang=en',
  terms: '/nutzungsbedingungen/?lang=en',
  support: '/kontakt/?lang=en',
};

// Campaign tags and anchors come along; the old address's `lang` does not.
const page = (lang, destination) =>
  `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MonDex</title><link rel="canonical" href="https://mondextcg.com${destination.split('?')[0]}"><meta http-equiv="refresh" content="0;url=${destination}"><script>const target=new URL(${JSON.stringify(destination)},location.origin);for(const [key,value] of new URLSearchParams(location.search)){if(key!=='lang')target.searchParams.set(key,value)}target.hash=location.hash;location.replace(target.href);</script></head><body><a href="${destination}">${lang === 'de' ? 'Weiter zu MonDex' : 'Continue to MonDex'}</a></body></html>`;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [path, destination] of Object.entries(OLD_PATHS)) {
    const file = `out/${path}/index.html`;
    if (existsSync(file)) continue;
    await mkdir(`out/${path}`, { recursive: true });
    await writeFile(file, page(path.startsWith('de/') ? 'de' : 'en', destination));
  }
}
