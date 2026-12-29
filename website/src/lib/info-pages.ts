// Contact and legal pages, one address per language. Not in the sitemap (they
// are noindex); the guides' pairs are in guides.ts.
import type { Metadata } from 'next';
import { counterpart, type Locale } from './guides';

export type InfoId = 'contact' | 'privacy' | 'terms' | 'imprint';

export const INFO_PATHS: Record<InfoId, Record<Locale, string>> = {
  contact: { en: '/kontakt/', de: '/de/kontakt/' },
  privacy: { en: '/datenschutz/', de: '/de/datenschutz/' },
  terms: { en: '/nutzungsbedingungen/', de: '/de/nutzungsbedingungen/' },
  imprint: { en: '/impressum/', de: '/de/impressum/' },
};

/** The same page in the other language: home, guides, contact and legal pages. */
export function otherPage(pathname: string, to: Locale): string | undefined {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return (
    counterpart(path, to) ??
    Object.values(INFO_PATHS).find((pair) => pair.en === path || pair.de === path)?.[to]
  );
}

export function infoMetadata(id: InfoId, locale: Locale): Metadata {
  const { en, de } = INFO_PATHS[id];
  return {
    alternates: {
      canonical: INFO_PATHS[id][locale],
      languages: { en, de, 'x-default': en },
    },
    robots: { index: false, follow: true },
  };
}
