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

/** Apple accepts campaign names of at most 30 characters. */
const CAMPAIGN_MAX = 30;

/** `web-<placement>`, plus `-<from>` when the visit came in through a tagged
 * link. When the name gets too long, the placement is shortened, not `from`. */
export function campaignName(placement: string, from?: string) {
  const tail = from ? `-${from}` : '';
  const head = `web-${placement}`.slice(0, CAMPAIGN_MAX - tail.length).replace(/-+$/, '');
  return head + tail;
}

/** The link behind a button; `placement` names where on the site it was tapped. */
export function appStoreUrl(locale: 'en' | 'de', placement: string) {
  const campaign = new URLSearchParams({
    pt: APP_STORE_PROVIDER,
    ct: campaignName(placement),
    mt: '8',
  });
  return `${appStoreListing(locale)}?${campaign}`;
}

// Where a visit came from: a link such as mondextcg.com/de/?from=tiktok.
// Only lower-case letters, digits and hyphens, at most 20 characters. The value
// lives in this page's memory and nowhere else (no cookie, no storage).
const FROM = /^[a-z0-9-]{1,20}$/;
const visit =
  typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('from');

/** The visit's `from`, if the link had a valid one. */
export const visitSource = visit && FROM.test(visit) ? visit : undefined;

// Links are rewritten when they are used, not when they are rendered: the
// static HTML and the first render stay identical, and no component needs to
// know about `from`. App Store links get it in their campaign name, links to
// other pages of this site carry it on.
if (typeof document !== 'undefined' && visitSource) {
  const tagged = new WeakMap<HTMLAnchorElement, string>();
  const tag = (event: Event) => {
    const link =
      event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link || tagged.get(link) === link.href) return;
    const url = new URL(link.href);
    const campaign = url.searchParams.get('ct');
    if (url.hostname === 'apps.apple.com' && campaign?.startsWith('web-'))
      url.searchParams.set('ct', campaignName(campaign.slice(4), visitSource));
    else if (url.origin === window.location.origin && url.pathname !== window.location.pathname)
      url.searchParams.set('from', visitSource);
    else return;
    link.href = url.href;
    tagged.set(link, link.href);
  };
  for (const type of ['click', 'auxclick', 'contextmenu'])
    document.addEventListener(type, tag, true);
}
