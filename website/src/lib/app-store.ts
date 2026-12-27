// MonDex on the App Store: the one place that knows its link.
//
// To see in App Store Connect (Analytics → Campaigns) which button brought a
// download, Apple needs our provider token beside the campaign name. Create any
// campaign link there and copy the number after `pt=` into APP_STORE_PROVIDER.
// Without it the links work, but Apple counts nothing, so none is added.

export const APP_STORE_ID = '6808037045';
const APP_STORE_PROVIDER: string = '';

/** The listing itself, in the visitor's language, without tracking (search engines, JSON-LD). */
export const appStoreListing = (locale: 'en' | 'de') =>
  `https://apps.apple.com/${locale === 'de' ? 'de' : 'us'}/app/id${APP_STORE_ID}`;

/** The link behind a button; `placement` names where on the site it was tapped. */
export function appStoreUrl(locale: 'en' | 'de', placement: string) {
  if (!APP_STORE_PROVIDER) return appStoreListing(locale);
  const campaign = new URLSearchParams({
    pt: APP_STORE_PROVIDER,
    ct: `web-${placement}`,
    mt: '8',
  });
  return `${appStoreListing(locale)}?${campaign}`;
}
