'use client';
// The footer of every page.
import { useLanguage } from './Language';
import { homeCopy } from '@/home/copy';
import { featureContent } from '@/lib/feature-content';
import { GUIDE_PATHS, type GuideId } from '@/lib/guides';
import { INFO_PATHS } from '@/lib/info-pages';

export function PageFooter() {
  const { locale } = useLanguage();
  const c = homeCopy[locale];
  const de = locale === 'de';
  const legal = [
    [INFO_PATHS.contact, c.footer.contact],
    [INFO_PATHS.privacy, c.footer.privacy],
    [INFO_PATHS.terms, c.footer.terms],
    [INFO_PATHS.imprint, c.footer.imprint],
  ] as const;
  return (
    <footer className="ft is-night" data-tone="night">
      <div className="ft-top">
        <p className="ft-tagline">{c.footer.tagline}</p>
        <nav className="ft-guides" aria-labelledby="ft-guides">
          <p id="ft-guides">{de ? 'Ratgeber' : 'Guides'}</p>
          <ul>
            {(Object.keys(GUIDE_PATHS) as GuideId[]).map((guide) => (
              <li key={guide}>
                <a href={GUIDE_PATHS[guide][locale]}>{featureContent[guide][locale].label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="ft-more">
          <p id="ft-more">{de ? 'Kontakt & Rechtliches' : 'Contact & legal'}</p>
          <ul>
            {legal.map(([paths, label]) => (
              <li key={paths.en}>
                <a href={paths[locale]}>{label}</a>
              </li>
            ))}
          </ul>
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
