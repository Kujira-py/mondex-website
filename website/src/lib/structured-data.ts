// JSON-LD for search engines and AI search: who makes MonDex, what the app is,
// what it costs, and the questions the page answers. Every value here must be
// visible on the page it is embedded in (Google's rule for structured data):
// prices and answers come from the same copy the page shows. No ratings or
// download counts: the page shows none.
import { homeCopy } from '@/home/copy';
import { appStoreListing } from './app-store';

export const SITE = 'https://mondextcg.com';
const ORG = `${SITE}/#organization`;
const WEBSITE = `${SITE}/#website`;
const APP = `${SITE}/#app`;

type Locale = 'en' | 'de';
type Json = Record<string, unknown>;

const organization: Json = {
  '@type': 'Organization',
  '@id': ORG,
  name: 'MonDex',
  url: `${SITE}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE}/assets/mondex-logo-512.png`,
    width: 512,
    height: 512,
  },
  email: 'contact@mondextcg.com',
};

const website = (locale: Locale): Json => ({
  '@type': 'WebSite',
  '@id': WEBSITE,
  name: 'MonDex',
  alternateName: 'MonDex TCG',
  url: `${SITE}/`,
  inLanguage: locale,
  publisher: { '@id': ORG },
});

/** The app itself, with the free download and both MonDex Plus plans. */
export function appEntity(locale: Locale): Json {
  const de = locale === 'de';
  const currency = de ? 'EUR' : 'USD';
  const availability = 'https://schema.org/InStock';
  const plan = (name: string, price: string, duration: string): Json => ({
    '@type': 'Offer',
    name,
    description: de
      ? 'Scannen nach den 7 Gratistagen, mehr Preisalarme und tiefere Einblicke'
      : 'Scanning after the 7 free days, more price alerts and deeper insights',
    category: 'subscription',
    price,
    priceCurrency: currency,
    availability,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price,
      priceCurrency: currency,
      billingDuration: duration,
    },
  });
  return {
    '@type': 'MobileApplication',
    '@id': APP,
    name: 'MonDex',
    alternateName: de ? 'MonDex: TCG Karten Scanner' : 'MonDex: TCG Card Value Scanner',
    description: homeCopy[locale].meta.description,
    operatingSystem: 'iOS 15.1 or later',
    applicationCategory: 'ReferenceApplication',
    inLanguage: ['en', 'de'],
    url: `${SITE}${de ? '/de/' : '/'}`,
    downloadUrl: appStoreListing(locale),
    sameAs: appStoreListing(locale),
    image: `${SITE}/${de ? 'og-de.jpg' : 'og.jpg'}`,
    publisher: { '@id': ORG },
    featureList: de
      ? [
          'Pokémon-Karten scannen: Auto-Modus ohne Knopfdruck oder Stapel mit bis zu 100 Karten',
          'Englische und japanische Karten; deutsche Karten werden am Bild erkannt',
          'Scannen auch ohne Verbindung',
          'Pokédex mit allen 1.025 Pokémon, der sich beim Sammeln füllt',
          'Fortschritt für englische und japanische Sets',
          'Deutsche Kartennamen, wo es einen deutschen Namen gibt',
          'TCGplayer-Marktpreise und eBay-Verkäufe, für englische Karten auch Cardmarket in Euro',
          'Preisalarme per Mitteilung',
          'Import aus anderen Apps und Tabellen, Export jederzeit',
        ]
      : [
          'Pokémon card scanner: hands-free Auto mode or Batch scanning of up to 100 cards',
          'English and Japanese cards; German cards are recognised by their artwork',
          'Scanning also without a connection',
          'A Pokédex of all 1,025 Pokémon that fills as you collect',
          'Set progress for English and Japanese sets',
          'German card names where a German name exists',
          'TCGplayer market prices and eBay sales, and Cardmarket in euros for English cards',
          'Price alerts by push notification',
          'Import from other apps and spreadsheets, export at any time',
        ],
    offers: [
      {
        '@type': 'Offer',
        name: de ? 'MonDex (kostenlos laden)' : 'MonDex (free download)',
        description: de
          ? 'Sammeln ist kostenlos. Scannen ist ab dem ersten Scan 7 Tage gratis.'
          : 'Collecting is free. Scanning is free for 7 days from your first scan.',
        price: '0',
        priceCurrency: currency,
        availability,
      },
      plan(de ? 'MonDex Plus, monatlich' : 'MonDex Plus, monthly', '3.99', 'P1M'),
      plan(de ? 'MonDex Plus, jährlich' : 'MonDex Plus, yearly', '29.99', 'P1Y'),
    ],
  };
}

function faqPage(locale: Locale): Json {
  const items = homeCopy[locale].faq.items;
  return {
    '@type': 'FAQPage',
    '@id': `${SITE}${locale === 'de' ? '/de/' : '/'}#faq`,
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item[0],
      acceptedAnswer: { '@type': 'Answer', text: item[1] },
    })),
  };
}

/** Everything the home page says about itself. */
export function homeJsonLd(locale: Locale): string {
  return serialise({
    '@context': 'https://schema.org',
    '@graph': [organization, website(locale), appEntity(locale), faqPage(locale)],
  });
}

/** A guide page: its place in the site, and what it is about. */
export function guideJsonLd(
  locale: Locale,
  path: string,
  name: string,
  description: string,
  faq: [string, string][] = [],
): string {
  const home = locale === 'de' ? `${SITE}/de/` : `${SITE}/`;
  return serialise({
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebPage',
        '@id': `${SITE}${path}`,
        url: `${SITE}${path}`,
        name,
        description,
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE },
        about: { '@id': APP },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'MonDex', item: home },
            { '@type': 'ListItem', position: 2, name, item: `${SITE}${path}` },
          ],
        },
      },
      appEntity(locale),
      ...(faq.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${SITE}${path}#questions`,
              inLanguage: locale,
              mainEntity: faq.map(([question, answer]) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
              })),
            },
          ]
        : []),
    ],
  });
}

// `<` is escaped so no string in the data can close the script element.
const serialise = (data: Json) => JSON.stringify(data).replace(/</g, '\\u003c');
