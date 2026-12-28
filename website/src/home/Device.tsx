'use client';
// An iPhone 17 Pro drawn in CSS (titanium band, buttons, Dynamic Island,
// glass). Inside it: pictures of the real app (AppScreen), and the scanner
// rebuilt in HTML from the app's own measurements, because it has to move.
// Its sizes are in app points: 1pt = 100cqw / 402.
import type { CSSProperties, ReactNode } from 'react';

export function Iphone({
  children,
  className = '',
  dark = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div className={`ip ${className}`} style={style} aria-hidden="true">
      <span className="ip-side" />
      <span className="ip-btn ip-action" />
      <span className="ip-btn ip-up" />
      <span className="ip-btn ip-down" />
      <span className="ip-btn ip-power" />
      <div className="ip-band">
        <div className={`ip-screen ${dark ? 'is-dark' : ''}`}>
          {children}
          <span className="ip-island" />
          <span className="ip-glass" />
        </div>
      </div>
    </div>
  );
}

function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={`ap-status ${light ? 'is-light' : ''}`}>
      <b>09:41</b>
      <span>
        <svg viewBox="0 0 18 12" width="18" height="12">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" width="16" height="12">
          <path d="M8 2.2c2.4 0 4.6.9 6.2 2.5l1.3-1.3A10.6 10.6 0 0 0 8 .4C5.1.4 2.4 1.5.5 3.4l1.3 1.3A8.8 8.8 0 0 1 8 2.2Zm0 3.6c1.4 0 2.7.5 3.7 1.4l1.3-1.3A7.1 7.1 0 0 0 8 4c-1.9 0-3.6.7-5 1.9l1.3 1.3c1-.9 2.3-1.4 3.7-1.4Zm0 3.6c.5 0 1 .2 1.3.5L8 11.2 6.7 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <i className="ap-battery">
          <i />
        </i>
      </span>
    </div>
  );
}

/** A card's picture: AVIF, WebP where a browser cannot read it. One file per
    card, so a card seen in the hero is already loaded in the scanner. */
export function CardArt({ art, lazy = true }: { art: string; lazy?: boolean }) {
  return (
    <picture className="card-art">
      <source type="image/avif" srcSet={`/assets/card-${art}-460.avif`} />
      <img
        src={`/assets/card-${art}-460.webp`}
        alt=""
        width={460}
        height={642}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
      />
    </picture>
  );
}

/** The app itself, in its own language. The picture has its status bar; the
    phone's island lies over it. */
export function AppScreen({
  name,
  locale,
  lazy = true,
}: {
  name: string;
  locale: 'en' | 'de';
  lazy?: boolean;
}) {
  return (
    <img
      className="ip-shot"
      src={`/assets/app/${name}-${locale}.webp`}
      alt=""
      width={804}
      height={1748}
      loading={lazy ? 'lazy' : 'eager'}
      // In the hero the cards around the phone come first.
      fetchPriority="low"
      decoding="async"
    />
  );
}

// The app's icons: Phosphor (MIT), the same drawings the app ships.
const ICONS = {
  close:
    'M205.66 194.34a8 8 0 0 1-11.32 11.32L128 139.31l-66.34 66.35a8 8 0 0 1-11.32-11.32L116.69 128 50.34 61.66a8 8 0 0 1 11.32-11.32L128 116.69l66.34-66.35a8 8 0 0 1 11.32 11.32L139.31 128Z',
  light:
    'M184 16H72a16 16 0 0 0-16 16v45.33a16.12 16.12 0 0 0 3.2 9.6L80 114.67V224a16 16 0 0 0 16 16h64a16 16 0 0 0 16-16V114.67l20.8-27.74a16.12 16.12 0 0 0 3.2-9.6V32a16 16 0 0 0-16-16M72 32h112v24H72zm91.2 73.07a16.12 16.12 0 0 0-3.2 9.6V224H96V114.67a16.12 16.12 0 0 0-3.2-9.6L72 77.33V72h112v5.33ZM136 120v32a8 8 0 0 1-16 0v-32a8 8 0 0 1 16 0',
  auto: 'M192 72v112a16 16 0 0 1-16 16H32a16 16 0 0 1-16-16V72a16 16 0 0 1 16-16h144a16 16 0 0 1 16 16m58 .25a8.23 8.23 0 0 0-6.63 1.22l-33.59 22.39a4 4 0 0 0-1.78 3.33v57.62a4 4 0 0 0 1.78 3.33l33.78 22.52a8 8 0 0 0 8.58.19 8.33 8.33 0 0 0 3.86-7.17V80a8 8 0 0 0-6-7.75',
  batch:
    'M230.91 172a8 8 0 0 1-2.91 10.91l-96 56a8 8 0 0 1-8.06 0l-96-56A8 8 0 0 1 36 169.09l92 53.65 92-53.65a8 8 0 0 1 10.91 2.91M220 121.09l-92 53.65-92-53.65a8 8 0 0 0-8 13.82l96 56a8 8 0 0 0 8.06 0l96-56a8 8 0 1 0-8.06-13.82M24 80a8 8 0 0 1 4-6.91l96-56a8 8 0 0 1 8.06 0l96 56a8 8 0 0 1 0 13.82l-96 56a8 8 0 0 1-8.06 0l-96-56A8 8 0 0 1 24 80m23.88 0L128 126.74 208.12 80 128 33.26Z',
  up: 'M216.49 168.49a12 12 0 0 1-17 0L128 97l-71.51 71.49a12 12 0 0 1-17-17l80-80a12 12 0 0 1 17 0l80 80a12 12 0 0 1 0 17',
  down: 'm213.66 101.66-80 80a8 8 0 0 1-11.32 0l-80-80a8 8 0 0 1 11.32-11.32L128 164.69l74.34-74.35a8 8 0 0 1 11.32 11.32',
  next: 'm221.66 133.66-72 72a8 8 0 0 1-11.32-11.32L196.69 136H40a8 8 0 0 1 0-16h156.69l-58.35-58.34a8 8 0 0 1 11.32-11.32l72 72a8 8 0 0 1 0 11.32',
  check:
    'm229.66 77.66-128 128a8 8 0 0 1-11.32 0l-56-56a8 8 0 0 1 11.32-11.32L96 188.69 218.34 66.34a8 8 0 0 1 11.32 11.32',
} as const;

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 256 256">
      <path d={ICONS[name]} />
    </svg>
  );
}

export type ScanText = {
  modes: readonly string[];
  found: string;
  cards: readonly (readonly string[])[];
  hint: readonly string[];
  total: readonly string[];
};

export const SCAN_ART = ['charizard', 'mew', 'pikachu'] as const;

/** Auto: the camera looks at a table, one card after the other is laid down,
    outlined, recognised and filed. The clock is in home.css ("The loop"). */
export function ScannerScreen({ t }: { t: ScanText }) {
  return (
    <div className="ap ap-scan">
      <div className="ap-scan-view">
        <img
          src="/assets/scan-table.webp"
          alt=""
          width={640}
          height={1382}
          loading="lazy"
          decoding="async"
        />
        <i className="ap-scan-rest" />
        {SCAN_ART.map((art, i) => (
          <span key={art} className="ap-scan-card" style={{ '--i': i } as CSSProperties}>
            <CardArt art={art} />
            <i className="is-red" />
            <i className="is-amber" />
            <i className="is-green" />
          </span>
        ))}
      </div>
      <StatusBar light />
      <div className="ap-scan-top">
        <span className="ap-round">
          <Icon name="close" />
        </span>
        <span className="ap-round">
          <Icon name="light" />
        </span>
        <span className="ap-scan-total">
          {t.total.map((total) => (
            <b key={total}>{total}</b>
          ))}
        </span>
      </div>
      <p className="ap-scan-hint">
        {t.hint.map((hint) => (
          <span key={hint}>{hint}</span>
        ))}
      </p>
      <div className="ap-scan-rail">
        {t.cards.map(([name, meta, price], i) => (
          <div key={name} className={`ap-scan-tile is-${SCAN_ART[i]}`}>
            <CardArt art={SCAN_ART[i]} />
            <span>
              <small>
                <Icon name="check" />
                {t.found}
              </small>
              <b>{name}</b>
              <small>{meta}</small>
            </span>
            <em>{price}</em>
            <Icon name="close" />
          </div>
        ))}
      </div>
      <div className="ap-scan-pages">
        {t.cards.map(([name]) => (
          <i key={name} />
        ))}
        <b />
      </div>
      <div className="ap-scan-bar">
        <span className="ap-scan-modes">
          <Icon name="up" />
          <span className="is-on">
            <Icon name="auto" />
            {t.modes[0]}
          </span>
          <span>
            <Icon name="batch" />
            {t.modes[1]}
          </span>
        </span>
        <span className="ap-scan-preset">
          EN · NM
          <Icon name="down" />
        </span>
        <span className="ap-scan-next">
          <Icon name="next" />
        </span>
      </div>
      {SCAN_ART.map((art, i) => (
        <span key={art} className="ap-scan-fly" style={{ '--i': i } as CSSProperties}>
          <CardArt art={art} />
        </span>
      ))}
    </div>
  );
}

type CardText = {
  name: string;
  number: string;
  set: string;
  track: string;
  rarity: string;
  manage: string;
  yours: [string, string];
  boxes: readonly (readonly string[])[];
};

/** A card's window: the art, then the four market boxes. */
export function CardScreen({ t, compact = false }: { t: CardText; compact?: boolean }) {
  return (
    <div className="ap ap-card">
      <StatusBar />
      <div className="ap-card-scroll">
        <div className="ap-card-art">
          <img
            src="/assets/card-mew-460.webp"
            alt=""
            width={460}
            height={642}
            loading="lazy"
            decoding="async"
          />
          <span className="holo" />
        </div>
        <div className="ap-card-title">
          <b>{t.name}</b>
          <span>{t.number}</span>
        </div>
        <div className="ap-card-row">
          <span className="ap-chip">{t.set}</span>
          <span className="ap-chip is-track">{t.track}</span>
        </div>
        <small className="ap-rarity">★★ {t.rarity}</small>
        <div className="ap-card-row">
          <span className="ap-manage">{t.manage}</span>
          <span className="ap-yours">
            <small>{t.yours[0]}</small>
            <b>{t.yours[1]}</b>
          </span>
        </div>
        {compact ? null : (
          <div className="ap-markets">
            {t.boxes.map(([market, value, label], i) => (
              <div key={market} className={`ap-market m${i}`}>
                <b className="ap-market-name">{market}</b>
                <strong>{value}</strong>
                <small>{label}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
