'use client';
import { AppScreen, CardArt, Iphone } from '../Device';
import type { HomeCopy } from '../copy';
import { GetApp } from '../GetApp';
import { css, Heading } from './shared';

// The hand of cards, left to right, and the colour each place has until its
// picture is there.
const FAN = [
  ['umbreon', '#2f7f78'],
  ['mew', '#c79a3e'],
  ['charizard', '#9d8bb8'],
  ['gengar', '#8f86bd'],
  ['pikachu', '#7d9a92'],
  ['rayquaza', '#7f9fb4'],
] as const;

function HeroStage({ locale }: { locale: 'en' | 'de' }) {
  return (
    <div className="hs">
      <div className="hs-fan">
        {FAN.map(([art, tint], i) => (
          <span
            key={art}
            className="hs-slot"
            style={css({ '--k': i - 2.5, '--ak': Math.abs(i - 2.5), '--n': i, '--tint': tint })}
          >
            <span className="hs-lift">
              <span className="holo-card" data-tilt="18">
                <span className="tf">
                  {/* The four a phone shows in full come before the scripts. */}
                  <CardArt art={art} lazy={false} priority={i > 0 && i < 5 ? 'high' : undefined} />
                  <span className="holo-foil" />
                  <span className="holo-glare" />
                </span>
              </span>
            </span>
          </span>
        ))}
      </div>
      <div className="hs-phone-wrap" data-tilt="6">
        <Iphone className="hs-phone">
          <AppScreen name="home" locale={locale} />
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
        <GetApp store={c.store} locale={locale} placement="hero" />
      </div>
      <HeroStage locale={locale} />
    </section>
  );
}
