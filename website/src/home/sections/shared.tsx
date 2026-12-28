'use client';
// What every section of the home page shares. Sections live one per file
// (Hero.tsx + hero.css, ...) and are put together in Home.tsx.
import type { CSSProperties, ReactNode } from 'react';
import { setPaused, usePaused } from '../motion';

/** Custom properties for the stylesheet: css({ '--i': 2 }). */
export const css = (vars: Record<string, string | number>) => vars as CSSProperties;

/** A section's heading: one sentence, one colour. It rises once, as a whole. */
export function Heading({
  children,
  as: Tag = 'h2',
  id,
  className = '',
}: {
  children: ReactNode;
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
}) {
  return (
    <Tag className={`hd ${className}`} id={id} data-reveal>
      {children}
    </Tag>
  );
}

// The hero's six cards arrive as AVIF. Shown again further down, they take that
// file from the cache instead of loading a WebP of the same card.
const HERO_CARD = /card-(umbreon|mew|charizard|gengar|pikachu|rayquaza)-(?:300|460)\.webp$/;

export function HeroCached({ src, children }: { src: string; children: ReactNode }) {
  const art = src.match(HERO_CARD)?.[1];
  if (!art) return <>{children}</>;
  return (
    <picture style={{ display: 'contents' }}>
      <source type="image/avif" srcSet={`/assets/card-${art}-460.avif`} />
      {children}
    </picture>
  );
}

/** A card face that tilts toward the pointer, with a foil that catches the light. */
export function Holo({
  src,
  w = 460,
  className = '',
  strength = 18,
  lazy = true,
  srcSet,
  sizes,
}: {
  src: string;
  w?: number;
  className?: string;
  strength?: number;
  lazy?: boolean;
  srcSet?: string;
  sizes?: string;
}) {
  return (
    <span className={`holo-card ${className}`} data-tilt={strength}>
      <span className="tf">
        <HeroCached src={src}>
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt=""
            width={w}
            height={Math.round(w * 1.395)}
            loading={lazy ? 'lazy' : 'eager'}
            // The hero's cards are the largest thing on a phone's first screen: they
            // load at normal priority, the ones further down after everything else.
            fetchPriority={lazy ? 'low' : 'auto'}
            decoding="async"
          />
        </HeroCached>
        <span className="holo-foil" />
        <span className="holo-glare" />
      </span>
    </span>
  );
}

/** Stops and starts everything that moves on the page (WCAG 2.2.2). Every
    scene that moves on its own carries one; they all switch together. */
export function PauseButton({ labels }: { labels: readonly string[] }) {
  const paused = usePaused();
  return (
    <button
      type="button"
      className="pause"
      aria-label={paused ? labels[1] : labels[0]}
      onClick={() => setPaused(!paused)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {paused ? <path d="M8 5.5v13l11-6.5z" /> : <path d="M8 5h3v14H8zM13 5h3v14h-3z" />}
      </svg>
    </button>
  );
}
