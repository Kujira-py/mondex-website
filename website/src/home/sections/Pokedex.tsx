'use client';
import { useEffect, useRef } from 'react';
import type { HomeCopy } from '../copy';
import { countUp } from '../motion';
import { Heading, css } from './shared';

// ——— Pokédex orbit ———
const INNER = [1, 25, 4, 133, 7, 94, 54, 150, 129, 197, 143, 151, 149, 175, 155, 282, 257, 249];
const UNSEEN = new Set([4, 54, 129, 143, 175, 257, 249, 155]);
const OUTER = [
  2, 3, 5, 6, 8, 9, 10, 11, 12, 142, 245, 258, 384, 393, 448, 470, 487, 493, 495, 570, 607, 643,
  658, 700,
];

function DexOrbit({ c, locale }: { c: HomeCopy['dex']; locale: 'en' | 'de' }) {
  const counter = useRef<HTMLSpanElement>(null);
  useEffect(
    () =>
      counter.current
        ? countUp(counter.current, 0, 11, locale === 'de' ? 'de-DE' : 'en-US', 1800)
        : undefined,
    [locale],
  );
  let unseen = 0;
  return (
    <div className="dx-orbit" data-play data-moving>
      <div className="dx-ring dx-r2">
        {OUTER.map((id, i) => (
          <span
            key={id}
            className="dx-tile"
            data-hover
            style={css({ '--a': `${(360 / OUTER.length) * i}deg` })}
          >
            <span className="dx-in">
              <img
                className={i % 3 === 1 ? '' : 'is-shadow'}
                src={`/assets/pokemon-${id}-160.webp`}
                alt=""
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
              />
            </span>
          </span>
        ))}
      </div>
      <div className="dx-ring dx-r1">
        {INNER.map((id, i) => {
          const hidden = UNSEEN.has(id);
          const d = hidden ? unseen++ : 0;
          return (
            <span
              key={id}
              className={`dx-tile ${hidden ? 'is-found' : ''}`}
              data-hover
              style={css({ '--a': `${(360 / INNER.length) * i}deg`, '--d': `${d * 1.6}s` })}
            >
              <span className="dx-in" tabIndex={-1}>
                <img
                  className="is-shadow"
                  src={`/assets/pokemon-${id}-160.webp`}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  className="is-colour"
                  src={`/assets/pokemon-${id}-160.webp`}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                />
                <span className="dx-name">{c.names[id]}</span>
              </span>
            </span>
          );
        })}
      </div>
      <div className="dx-core">
        <span className="dx-count" ref={counter}>
          11
        </span>
        <span className="dx-of">{c.counter}</span>
        <span className="dx-new">
          <img src="/assets/pokemon-6-160.webp" alt="" width={160} height={160} loading="lazy" />
          {c.moment}
        </span>
      </div>
    </div>
  );
}

export function Pokedex({ c, locale }: { c: HomeCopy['dex']; locale: 'en' | 'de' }) {
  return (
    <section className="dx is-night" id="pokedex" data-tone="night">
      <div className="sec-head is-centred">
        <Heading>{c.title}</Heading>
        <p className="lead" data-reveal>
          {c.body}
        </p>
      </div>
      <DexOrbit c={c} locale={locale} />
    </section>
  );
}
