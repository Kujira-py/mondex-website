'use client';
import { HomeScreen, Iphone } from '../Device';
import type { HomeCopy } from '../copy';
import { GetApp } from '../GetApp';
import { Heading, css, Holo } from './shared';

// ——— Hero ———
const FAN = ['umbreon', 'mew', 'charizard', 'gengar', 'pikachu', 'rayquaza'] as const;

function HeroStage({ c }: { c: HomeCopy }) {
  return (
    <div className="hs" data-play>
      <div className="hs-fan">
        {FAN.map((art, i) => (
          <span
            key={art}
            className="hs-slot"
            style={css({ '--k': i - 2.5, '--ak': Math.abs(i - 2.5), '--n': i })}
          >
            <span className="hs-float">
              <Holo
                src={`/assets/card-${art}-460.webp`}
                srcSet={`/assets/card-${art}-300.webp 300w, /assets/card-${art}-460.webp 460w`}
                sizes="(min-width: 960px) 230px, 44vw"
                lazy={false}
              />
            </span>
          </span>
        ))}
      </div>
      <div className="hs-phone-wrap" data-tilt="8">
        <Iphone className="hs-phone">
          <HomeScreen t={c.home} />
        </Iphone>
      </div>
    </div>
  );
}

export function Hero({ c, locale }: { c: HomeCopy; locale: 'en' | 'de' }) {
  return (
    <section className="hero" id="top" data-tone="light">
      <div className="hero-copy">
        {/* The kicker is part of the h1, so the page's main heading names what MonDex is. */}
        <Heading as="h1" className="hd-hero">
          <span className="hero-kicker">{c.hero.kicker}</span> {c.hero.title[0]}
          <br />
          {c.hero.title[1]}
        </Heading>
        <p className="lead hero-lead">{c.hero.body}</p>
        <div className="hero-cta">
          <GetApp store={c.store} locale={locale} placement="hero" />
        </div>
      </div>
      <HeroStage c={c} />
    </section>
  );
}
