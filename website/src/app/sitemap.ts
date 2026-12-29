import type { MetadataRoute } from 'next';
import { PAGE_PAIRS } from '@/lib/guides';
export const dynamic = 'force-static';

const SITE = 'https://mondextcg.com';

// Contact and legal pages are not offered to search.
const LEFT_OUT = /\/(kontakt|impressum|datenschutz|nutzungsbedingungen)\/$/;

// The day a page's words last changed (YYYY-MM-DD), by path, where it is known.
// A page not listed here has no <lastmod>: search engines stop trusting dates
// that move with every publish.
const CHANGED: Record<string, string> = {};

// Each page with its other-language twin (hreflang), so search engines pair
// /pokemon-tcg-scanner/ with /de/pokemon-karten-scanner/ and so on.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_PAIRS.filter((pair) => !LEFT_OUT.test(pair.en)).flatMap((pair) =>
    (['en', 'de'] as const).map((locale) => ({
      url: `${SITE}${pair[locale]}`,
      ...(CHANGED[pair[locale]] && { lastModified: CHANGED[pair[locale]] }),
      alternates: {
        languages: {
          en: `${SITE}${pair.en}`,
          de: `${SITE}${pair.de}`,
          'x-default': `${SITE}${pair.en}`,
        },
      },
    })),
  );
}
