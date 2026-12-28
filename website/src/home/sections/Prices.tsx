'use client';
import { useEffect, useRef, useState } from 'react';
import { CardScreen, Iphone } from '../Device';
import type { HomeCopy } from '../copy';
import { Heading, css } from './shared';

// ——— Prices: one card, every market around it ———
function PriceShowcase({ c }: { c: HomeCopy['prices'] }) {
  return (
    <div className="pr">
      <article className="pr-main" data-reveal data-play>
        <div className="pr-text">
          <p>{c.note}</p>
        </div>
        <div className="pr-stage">
          <Iphone className="pr-phone">
            <CardScreen t={c.card} compact />
          </Iphone>
          {c.card.boxes.map(([market, value, label], i) => (
            <div key={market} className={`pr-box b${i}`} style={css({ '--i': i })}>
              <b>
                <i />
                {market}
              </b>
              <strong>{value}</strong>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </article>
      <article className="pr-tile pr-alerts" data-reveal>
        <div className="pr-text">
          <h3>{c.alerts.title}</h3>
          <p>{c.alerts.body}</p>
        </div>
        <AlertScene c={c.alerts} />
      </article>
      <article className="pr-tile pr-hide" data-reveal data-play>
        <div className="pr-text">
          <h3>{c.hide.title}</h3>
          <p>{c.hide.body}</p>
        </div>
        <HideValues c={c.hide} />
      </article>
    </div>
  );
}

function AlertScene({ c }: { c: HomeCopy['prices']['alerts'] }) {
  return (
    <div className="al" aria-hidden="true">
      <div className="al-push">
        <span className="al-app">
          <img src="/assets/orbit.svg" alt="" width={24} height={24} />
        </span>
        <span className="al-text">
          <b>{c.push[0]}</b>
          <span>{c.push[1]}</span>
        </span>
        <small>{c.push[2]}</small>
      </div>
      <div className="al-card">
        <div className="al-head">
          <img
            src="/assets/card-charizard-300.webp"
            alt=""
            width={300}
            height={419}
            loading="lazy"
          />
          <span>
            <b>{c.tracker[0]}</b>
            <small>{c.tracker[1]}</small>
            <strong>{c.tracker[2]}</strong>
          </span>
          <em>{c.tracker[3]}</em>
        </div>
        <span className="al-reached">✓ {c.tracker[4]}</span>
        <svg className="al-chart" viewBox="0 0 320 120" preserveAspectRatio="none">
          <defs>
            <linearGradient id="al-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#7554bd" stopOpacity="0.22" />
              <stop offset="1" stopColor="#7554bd" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line className="al-target" x1="0" x2="320" y1="34" y2="34" />
          <path
            className="al-area"
            d="M0 96 L28 90 L56 98 L84 84 L112 89 L140 76 L168 82 L196 72 L224 66 L252 70 L280 46 L304 22 L304 120 L0 120 Z"
          />
          <path
            className="al-line"
            pathLength="1"
            d="M0 96 L28 90 L56 98 L84 84 L112 89 L140 76 L168 82 L196 72 L224 66 L252 70 L280 46 L304 22"
          />
          <circle className="al-dot" cx="304" cy="22" r="5" />
        </svg>
      </div>
    </div>
  );
}

function HideValues({ c }: { c: HomeCopy['prices']['hide'] }) {
  const [shown, setShown] = useState(true);
  const touched = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  // Until someone uses the switch, it shows itself off while on screen.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      const playing = root.current?.closest('.is-playing');
      if (!touched.current && playing) setShown((v) => !v);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div className={`hv ${shown ? '' : 'is-hidden'}`} ref={root}>
      <label className="hv-switch">
        <span>{c.toggle}</span>
        <input
          type="checkbox"
          role="switch"
          checked={shown}
          onChange={(e) => {
            touched.current = true;
            setShown(e.target.checked);
          }}
        />
        <i aria-hidden="true" />
      </label>
      <ul>
        {c.rows.map(([name, meta, price, art]) => (
          <li key={name}>
            <img
              src={`/assets/card-${art}-300.webp`}
              alt=""
              width={300}
              height={419}
              loading="lazy"
            />
            <span>
              <b>{name}</b>
              <small>{meta}</small>
            </span>
            <em aria-hidden={!shown}>
              <span className="hv-price">{price}</span>
              <span className="hv-dots">•••</span>
            </em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Prices({ c }: { c: HomeCopy['prices'] }) {
  return (
    <section className="ps" id="preise" data-tone="light">
      <div className="sec-head">
        <Heading>{c.title}</Heading>
        <p className="lead" data-reveal>
          {c.body}
        </p>
      </div>
      <PriceShowcase c={c} />
    </section>
  );
}
