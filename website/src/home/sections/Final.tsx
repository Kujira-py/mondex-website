'use client';
import { type ReactNode } from 'react';
import type { HomeCopy } from '../copy';
import { GetApp } from '../GetApp';
import { Heading, css } from './shared';

// ——— Final ———
const ORBITING = ['charizard', 'mew', 'pikachu', 'umbreon', 'gengar'] as const;

function FinalOrbit({ children }: { children: ReactNode }) {
  return (
    <div className="fo" data-play>
      <div className="fo-stage" aria-hidden="true">
        <span className="fo-ring fo-r1" />
        <span className="fo-ring fo-r2" />
        <span className="fo-ring fo-r3" />
        <img
          className="fo-logo"
          src="/assets/orbit.svg"
          alt=""
          width={96}
          height={96}
          loading="lazy"
        />
        <div className="fo-cards">
          {ORBITING.map((art, i) => (
            <span
              key={art}
              className="fo-card"
              style={css({ '--a': `${(360 / ORBITING.length) * i}deg` })}
            >
              <span className="fo-in">
                <img
                  src={`/assets/card-${art}-300.webp`}
                  alt=""
                  width={300}
                  height={419}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </span>
          ))}
        </div>
      </div>
      <div className="fo-core">{children}</div>
    </div>
  );
}

export function Final({ c, locale }: { c: HomeCopy; locale: 'en' | 'de' }) {
  return (
    <section className="fin is-night" id="holen" data-tone="night">
      <FinalOrbit>
        <Heading>{c.final.title}</Heading>
        <p className="lead" data-reveal>
          {c.final.body}
        </p>
        <div className="fin-cta" data-reveal>
          <GetApp store={c.store} locale={locale} placement="final" dark />
        </div>
      </FinalOrbit>
    </section>
  );
}
