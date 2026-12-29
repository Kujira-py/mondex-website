'use client';
// The header of every page. `home` is true on the home page itself, where the
// links only scroll; elsewhere they lead to the home page in this language.
// Below 960 px the links live in a menu.
import { useEffect, useRef, useState } from 'react';
import { Brand } from './Primitives';
import { LanguageSwitch, useLanguage } from './Language';
import { appStoreUrl } from '@/lib/app-store';
import { featureContent } from '@/lib/feature-content';
import { GUIDE_PATHS, type GuideId } from '@/lib/guides';
import { INFO_PATHS } from '@/lib/info-pages';
import { homeCopy } from '@/home/copy';

export function PageHeader({ home = false }: { home?: boolean }) {
  const { locale } = useLanguage();
  const c = homeCopy[locale];
  const root = home ? '' : locale === 'de' ? '/de/' : '/';
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const de = locale === 'de';
  const sections = [
    ['scanner', c.nav.scan],
    ['pokedex', c.nav.dex],
    ['preise', c.nav.prices],
    ['plus', c.nav.plus],
    ['fragen', c.nav.faq],
  ];

  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia('(min-width: 960px)');
    const close = () => setOpen(false);
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', outside);
    wide.addEventListener('change', close);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('pointerdown', outside);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className="nav" ref={header}>
      <div className="nav-pill">
        <a href={`${root}#top`} className="nav-brand" aria-label="MonDex">
          <Brand />
        </a>
        <nav className="nav-links" aria-label={de ? 'Hauptnavigation' : 'Main'}>
          {sections.map(([id, label]) => (
            <a key={id} href={`${root}#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <LanguageSwitch />
        <a className="nav-cta" href={appStoreUrl(locale, 'header')} data-magnet>
          <span>{c.nav.cta}</span>
        </a>
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-label={de ? 'Menü' : 'Menu'}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          <span />
        </button>
      </div>
      <nav
        id="nav-menu"
        className="nav-menu"
        aria-label={de ? 'Menü' : 'Menu'}
        hidden={!open}
        onClick={(event) => {
          if ((event.target as Element).closest('a')) setOpen(false);
        }}
      >
        <ul>
          {sections.map(([id, label]) => (
            <li key={id}>
              <a href={`${root}#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
        <p>{de ? 'Ratgeber' : 'Guides'}</p>
        <ul className="nav-menu-small">
          {(Object.keys(GUIDE_PATHS) as GuideId[]).map((guide) => (
            <li key={guide}>
              <a href={GUIDE_PATHS[guide][locale]}>{featureContent[guide][locale].label}</a>
            </li>
          ))}
          <li>
            <a href={INFO_PATHS.contact[locale]}>{c.footer.contact}</a>
          </li>
        </ul>
        <LanguageSwitch />
      </nav>
    </header>
  );
}
