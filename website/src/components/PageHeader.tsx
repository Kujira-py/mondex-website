'use client';
// The header of every page. `home` is true on the home page itself, where the
// links only scroll; elsewhere they lead to the home page in this language.
import { Brand } from './Primitives';
import { LanguageSwitch, useLanguage } from './Language';
import { appStoreUrl } from '@/lib/app-store';
import { homeCopy } from '@/home/copy';

export function PageHeader({ home = false }: { home?: boolean }) {
  const { locale } = useLanguage();
  const c = homeCopy[locale];
  const root = home ? '' : locale === 'de' ? '/de/' : '/';
  return (
    <header className="nav">
      <div className="nav-pill">
        <a href={`${root}#top`} className="nav-brand" aria-label="MonDex">
          <Brand />
        </a>
        <nav className="nav-links" aria-label={locale === 'de' ? 'Hauptnavigation' : 'Main'}>
          <a href={`${root}#scanner`}>{c.nav.scan}</a>
          <a href={`${root}#pokedex`}>{c.nav.dex}</a>
          <a href={`${root}#preise`}>{c.nav.prices}</a>
          <a href={`${root}#plus`}>{c.nav.plus}</a>
          <a href={`${root}#fragen`}>{c.nav.faq}</a>
        </nav>
        <LanguageSwitch />
        <a className="nav-cta" href={appStoreUrl(locale, 'header')} data-magnet>
          <span>{c.nav.cta}</span>
        </a>
      </div>
    </header>
  );
}
