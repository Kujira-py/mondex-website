'use client';

import { useLanguage } from './Language';
import { Arrow, Brand } from './Primitives';
import { siteContent } from '@/lib/site-content';
import { featureContent } from '@/lib/feature-content';
import { GUIDE_PATHS, type GuideId } from '@/lib/guides';
import { appStoreUrl } from '@/lib/app-store';

export function SiteFooter({ home = false }: { home?: boolean }) {
  const { copy, locale } = useLanguage();
  const c = siteContent[locale].footer;
  // Sections of the home page in this language (the home page has its own footer).
  const root = home ? '' : locale === 'de' ? '/de/' : '/';
  return (
    <footer className="site-footer complete-footer section-shell">
      <div className="footer-top">
        <a href={`${root}#top`} aria-label={copy.footer.home}>
          <Brand />
        </a>
        <a className="text-link" href={`${root}#top`}>
          {copy.footer.top}
          <Arrow up />
        </a>
      </div>
      <div className="footer-columns">
        <p className="footer-tagline">{copy.footer.tagline}</p>
        <nav aria-label={c.explore}>
          <h2>{c.explore}</h2>
          {['scanner', 'pokedex', 'preise', 'plus'].map((id, i) => (
            <a key={id} href={`${root}#${id}`}>
              {c.links[i]}
            </a>
          ))}
        </nav>
        <nav aria-label={c.learn}>
          <h2>{c.learn}</h2>
          {(Object.keys(GUIDE_PATHS) as GuideId[]).map((guide) => (
            <a key={guide} href={GUIDE_PATHS[guide][locale]}>
              {featureContent[guide][locale].label}
            </a>
          ))}
          <a href={`${root}#fragen`}>{c.faq}</a>
        </nav>
        <nav aria-label={c.support}>
          <h2>{c.support}</h2>
          <a href="/kontakt/">{c.contact}</a>
          <a href="/datenschutz/">{c.privacy}</a>
          <a href="/nutzungsbedingungen/">{c.terms}</a>
          <a href="/impressum/">{c.legal}</a>
          <a href={appStoreUrl(locale, 'footer')}>{c.download}</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>{c.copyright}</span>
        <p>{copy.footer.legal}</p>
      </div>
    </footer>
  );
}
