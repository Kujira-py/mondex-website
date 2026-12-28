'use client';
// The footer of every page.
import { useLanguage } from './Language';
import { homeCopy } from '@/home/copy';
import { featureContent } from '@/lib/feature-content';
import { GUIDE_PATHS, type GuideId } from '@/lib/guides';

export function PageFooter() {
  const { locale } = useLanguage();
  const c = homeCopy[locale];
  return (
    <footer className="ft is-night" data-tone="night">
      <div className="ft-top">
        <p>{c.footer.tagline}</p>
        <nav aria-label={locale === 'de' ? 'Ratgeber' : 'Guides'}>
          {(Object.keys(GUIDE_PATHS) as GuideId[]).map((guide) => (
            <a key={guide} href={GUIDE_PATHS[guide][locale]}>
              {featureContent[guide][locale].label}
            </a>
          ))}
        </nav>
        <nav aria-label="Footer">
          <a href="/kontakt/">{c.footer.contact}</a>
          <a href="/datenschutz/">{c.footer.privacy}</a>
          <a href="/nutzungsbedingungen/">{c.footer.terms}</a>
          <a href="/impressum/">{c.footer.imprint}</a>
        </nav>
      </div>
      <p className="ft-word" aria-hidden="true">
        M<img src="/assets/orbit.svg" alt="" width={200} height={200} />
        nDex
      </p>
      <p className="ft-fine">{c.footer.note}</p>
      <p className="ft-fine">© 2026 MonDex. {c.footer.legal}</p>
    </footer>
  );
}
