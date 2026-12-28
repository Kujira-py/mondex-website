'use client';
import Link from 'next/link';

import type { ReactNode } from 'react';
import type { Locale } from '@/lib/messages';
import { useLanguage } from '../Language';
import { Arrow } from '../Primitives';
import { homeCopy } from '@/home/copy';
import { contactEmail, mailto } from '@/lib/site-content';

export const operator = {
  name: 'Naran Solutions',
  address: 'St. Tirana 42, 10000 Pristina, Kosovo',
  phone: '+383 44 871 333',
  register: '',
  responsible: 'Vigan Mustafa',
  appStoreSeller: 'Vigan Mustafa',
};
export const COPYRIGHT_YEAR = '2026';
export const PRIVACY_LAST_UPDATED = '2026-12-28';
export const TERMS_LAST_UPDATED = '2026-12-28';

export function Fill({ children }: { children: string }) {
  return /^\[[\s\S]*\]$/.test(children.trim()) ? (
    <mark className="legal-pending" data-legal-pending>
      {children}
    </mark>
  ) : (
    <>{children}</>
  );
}
export function formatDate(value: string, locale: Locale) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? (
    new Date(`${value}T12:00:00Z`).toLocaleDateString(locale === 'en' ? 'en-GB' : 'de-DE', {
      dateStyle: 'long',
      timeZone: 'UTC',
    })
  ) : (
    <Fill>{value}</Fill>
  );
}
/** The same notice as in the footer of every page. */
export const trademark: Record<Locale, ReactNode> = {
  en: homeCopy.en.footer.legal,
  de: homeCopy.de.footer.legal,
};
export const Mail = ({ subject }: { subject?: string }) => (
  <a href={mailto(subject)}>{contactEmail}</a>
);
export const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} rel="noreferrer">
    {children}
  </a>
);
/** A link to another information page, in the reader's language. */
export function Local({ to, children }: { to: string; children: ReactNode }) {
  const { locale } = useLanguage();
  const [path, hash] = to.split('#');
  const page = `${locale === 'de' ? '/de' : ''}${path.replace(/\/$/, '')}/`;
  return <a href={`${page}${hash ? `#${hash}` : ''}`}>{children}</a>;
}
export function InfoIntro({
  label,
  title,
  children,
  head = true,
}: {
  label: string;
  title: string;
  children?: ReactNode;
  /** false when the page sets its title and description itself (Next metadata). */
  head?: boolean;
}) {
  const { locale } = useLanguage();
  return (
    <>
      {head && <title>{`${label} · MonDex`}</title>}
      {head && (
        <meta
          name="description"
          content={
            locale === 'en'
              ? `${label} for MonDex, the Pokémon card collecting app.`
              : `${label} für MonDex, die App für deine Pokémon-Kartensammlung.`
          }
        />
      )}
      <nav
        className="info-breadcrumb"
        aria-label={locale === 'en' ? 'Breadcrumb' : 'Brotkrumennavigation'}
      >
        <Link href={locale === 'de' ? '/de/' : '/'}>
          <span>
            <Arrow />
          </span>{' '}
          MonDex
        </Link>
        <span aria-current="page">{label}</span>
      </nav>
      <header className="info-intro">
        <h1>{title}</h1>
        {children}
      </header>
    </>
  );
}
export function Rows({ items }: { items: [ReactNode, ReactNode][] }) {
  return (
    <dl className="info-rows">
      {items.map(([term, detail], i) => (
        <div key={i}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
export type InfoSection = { id: string; title: string; body: ReactNode };
export function InfoSections({ sections, toc }: { sections: InfoSection[]; toc?: string }) {
  return (
    <div className={toc ? 'info-layout' : 'info-single'}>
      {toc && (
        <nav className="info-toc" aria-label={toc}>
          <strong>{toc}</strong>
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
        </nav>
      )}
      <div className="info-sections">
        {sections.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            {section.body}
          </section>
        ))}
      </div>
    </div>
  );
}
