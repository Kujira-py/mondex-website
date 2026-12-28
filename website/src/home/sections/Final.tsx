'use client';
import type { HomeCopy } from '../copy';
import { GetApp } from '../GetApp';
import { Heading, Holo } from './shared';

// Five very different cards: each could be somebody's first.
const HAND = ['eevee', 'lugia', 'charizard-ja', 'squirtle', 'magikarp'] as const;

export function Final({ c, locale }: { c: HomeCopy; locale: 'en' | 'de' }) {
  return (
    <section className="fin is-night" id="holen" data-tone="night">
      {/* They slide in once and stay. */}
      <div className="fin-cards" data-reveal aria-hidden="true">
        {HAND.map((art, i) => (
          <span key={art} className={`fin-card fin-card${i}`}>
            <Holo src={`/assets/card-${art}-300.webp`} w={300} />
          </span>
        ))}
      </div>
      <div className="fin-core">
        <Heading>{c.final.title}</Heading>
        <p className="lead" data-reveal>
          {c.final.body}
        </p>
        <div className="fin-cta" data-reveal>
          <GetApp store={c.store} locale={locale} placement="final" dark />
        </div>
      </div>
    </section>
  );
}
