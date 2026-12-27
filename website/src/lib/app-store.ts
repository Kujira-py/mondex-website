// MonDex on the App Store: the one place that knows its link.
//
// App Store Connect (Analytics → Campaigns) shows which button brought a
// download: each link carries our provider token (`pt`, the same for every
// campaign, public) and its own campaign name (`ct`, web-…). A campaign shows
// there about a day after its first five downloads.

export const APP_STORE_ID = '6808037045';
export const APP_STORE_PROVIDER = '128891405';

/** The listing itself, in the visitor's language, without tracking (search engines, JSON-LD). */
export const appStoreListing = (locale: 'en' | 'de') =>
  `https://apps.apple.com/${locale === 'de' ? 'de' : 'us'}/app/id${APP_STORE_ID}`;

/** The link behind a button; `placement` names where on the site it was tapped. */
export function appStoreUrl(locale: 'en' | 'de', placement: string) {
  const campaign = new URLSearchParams({
    pt: APP_STORE_PROVIDER,
    ct: `web-${placement}`,
    mt: '8',
  });
  return `${appStoreListing(locale)}?${campaign}`;
}
