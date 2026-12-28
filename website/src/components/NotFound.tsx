'use client';
import { useEffect } from 'react';
import { InfoShell } from './info/InfoShell';
import { NotFoundLanguage, useLanguage } from './Language';
import { featureContent } from '@/lib/feature-content';
import { GUIDE_PATHS, type GuideId } from '@/lib/guides';
import { Arrow } from './Primitives';

const copy = {
  en: { title: 'This page doesn’t exist.', home: 'Go to the home page', guides: 'Guides' },
  de: { title: 'Diese Seite gibt es nicht.', home: 'Zur Startseite', guides: 'Ratgeber' },
};

function Content() {
  const { locale } = useLanguage();
  const c = copy[locale];
  useEffect(() => {
    document.title = `${locale === 'de' ? 'Seite nicht gefunden' : 'Page not found'} · MonDex`;
  }, [locale]);
  return (
    <InfoShell>
      <div className="nf">
        {/* A face-down card of our own: MonDex's mark, not a game's card back. */}
        <div className="nf-card" aria-hidden="true">
          <img src="/assets/orbit.svg" alt="" width={72} height={72} />
        </div>
        <h1>{c.title}</h1>
        <a className="button primary" href={locale === 'de' ? '/de/' : '/'}>
          {c.home}
        </a>
        <nav className="info-sections" aria-label={c.guides}>
          <ul className="guide-links">
            {(Object.keys(GUIDE_PATHS) as GuideId[]).map((guide) => (
              <li key={guide}>
                <a href={GUIDE_PATHS[guide][locale]}>
                  {featureContent[guide][locale].label}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </InfoShell>
  );
}

export function NotFound() {
  return (
    <NotFoundLanguage>
      <Content />
    </NotFoundLanguage>
  );
}
