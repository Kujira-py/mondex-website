'use client';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/components/Language';
import { Iphone } from '../Device';
import type { HomeCopy } from '../copy';
import { isPaused } from '../motion';
import { Heading, HeroCached } from './shared';
import { wantsStill, whenSeen } from './whenSeen';

// ——— One card: the app's own screen, and what its four prices are ———
function CardPrices({ c }: { c: HomeCopy['prices'] }) {
  const { locale } = useLanguage();
  const { name, number, set, boxes } = c.card;
  return (
    <article className="pr-main" data-reveal>
      <div className="pr-stage">
        <Iphone className="pr-phone">
          <img
            className="pr-shot"
            src={`/assets/app/card-${locale}.webp`}
            alt=""
            width={804}
            height={1746}
            loading="lazy"
            decoding="async"
          />
        </Iphone>
      </div>
      <div className="pr-side">
        <header>
          <h3>{name}</h3>
          <p>
            {set} · {number}
          </p>
          <p className="pr-example">{c.example}</p>
        </header>
        <dl className="pr-list">
          {boxes.map(([market, value, label]) => (
            <div key={market}>
              <dt>{market}</dt>
              <dd className="pr-value">{value}</dd>
              <dd className="pr-what">{label}</dd>
            </div>
          ))}
        </dl>
        <p className="pr-note">{c.note}</p>
      </div>
    </article>
  );
}

// ——— A price alert ———
// The line is drawn once, the price keeps to its head, and the notification
// arrives when the line has passed the target. The markup is how it ends.
const TOP = 12;
const LOW = 60;
const DRAW = 1800;
/** How much of the line is there before the scene runs. */
const PAST = 0.28;
/** A price's place in the chart, in percent from the top. */
const height = (value: number, min: number, max: number) =>
  LOW - ((value - min) / (max - min)) * (LOW - TOP);

function AlertScene({ c }: { c: HomeCopy['prices']['alerts'] }) {
  const { series, target } = c;
  const root = useRef<HTMLDivElement>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const drawn = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const price = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<'wait' | 'done'>('done');

  const min = Math.min(...series);
  const max = Math.max(...series);
  const level = (value: number) => height(value, min, max);
  const last = series.length - 1;
  // The dot rests a little inside the tile's right edge.
  const points = series.map((value, i) => [(i / last) * 92, level(value)] as const);
  const line = points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L');

  useEffect(() => {
    if (wantsStill()) return undefined;
    let frame = 0;
    const final = c.tracker[2];
    const draw = (t: number) => {
      const at = t * last;
      const i = Math.min(last - 1, Math.floor(at));
      const value = series[i] + (series[i + 1] - series[i]) * (at - i);
      const shown = t * 92;
      if (wipe.current) wipe.current.style.transform = `translateX(${shown - 100}%)`;
      if (drawn.current) drawn.current.style.transform = `translateX(${100 - shown}%)`;
      if (dot.current) {
        dot.current.style.left = `${shown}%`;
        dot.current.style.top = `${height(value, min, max)}%`;
      }
      // "325 €" and "$352" keep their own shape; only the number runs.
      const label = price.current?.firstChild;
      if (label) label.nodeValue = t < 1 ? final.replace(/\d+/, String(Math.round(value))) : final;
    };
    const stop = whenSeen(root.current, 0.6, {
      ready: () => {
        setPhase('wait');
        draw(PAST);
      },
      run: () => {
        const begin = performance.now() + 350;
        const step = (now: number) => {
          const p = isPaused() ? 1 : Math.min(1, Math.max(0, (now - begin) / DRAW));
          draw(PAST + (1 - PAST) * (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2));
          if (p < 1) frame = requestAnimationFrame(step);
          else setPhase('done');
        };
        frame = requestAnimationFrame(step);
      },
    });
    return () => {
      stop?.();
      cancelAnimationFrame(frame);
      draw(1);
    };
  }, [c, series, last, min, max]);

  return (
    <div className="al" data-phase={phase} ref={root} aria-hidden="true">
      <div className="al-push">
        <img src="/assets/mondex-icon-120.webp" alt="" width={120} height={120} loading="lazy" />
        <span className="al-text">
          <b>{c.push[0]}</b>
          <span>{c.push[1]}</span>
        </span>
        <small>{c.push[2]}</small>
      </div>
      <div className="al-track">
        <div className="al-head">
          <HeroCached src="/assets/card-charizard-300.webp">
            <img
              src="/assets/card-charizard-300.webp"
              alt=""
              width={300}
              height={419}
              loading="lazy"
            />
          </HeroCached>
          <span>
            <b>{c.tracker[0]}</b>
            <small>{c.tracker[1]}</small>
          </span>
          <span className="al-now">
            <strong ref={price}>{c.tracker[2]}</strong>
            <em>
              <span>{c.tracker[3]}</span>
              <span>{c.tracker[4]}</span>
            </em>
          </span>
        </div>
        <div className="al-chart">
          <span className="al-target" style={{ top: `${level(target)}%` }}>
            {c.goal}
          </span>
          <div className="al-wipe" ref={wipe} style={{ transform: 'translateX(-8%)' }}>
            <div ref={drawn} style={{ transform: 'translateX(8%)' }}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="al-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#7554bd" stopOpacity="0.15" />
                    <stop offset="1" stopColor="#7554bd" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path className="al-area" d={`M${line} L92 100 L0 100 Z`} />
                <path className="al-line" d={`M${line}`} />
              </svg>
            </div>
          </div>
          <span
            className="al-dot"
            ref={dot}
            style={{ left: '92%', top: `${level(series[last])}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// ——— Hide every value ———
function HideValues({ c }: { c: HomeCopy['prices']['hide'] }) {
  const [shown, setShown] = useState(true);
  // The one demonstration, off and on again, only until someone uses the switch.
  const [demo, setDemo] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const visible = shown && !demo;
  useEffect(() => {
    if (wantsStill()) return undefined;
    const pending = timers.current;
    const stop = whenSeen(root.current, 0.7, {
      ready: () => {},
      run: () => {
        // Beside the alert, it waits until that scene is over.
        const at = window.matchMedia('(min-width: 960px)').matches ? 3600 : 900;
        pending.push(
          window.setTimeout(() => !isPaused() && setDemo(true), at),
          window.setTimeout(() => setDemo(false), at + 1800),
        );
      },
    });
    return () => {
      stop?.();
      pending.forEach(clearTimeout);
    };
  }, []);
  return (
    <div className={`hv ${visible ? '' : 'is-off'}`} ref={root}>
      <label className="hv-switch">
        <span>{c.toggle}</span>
        <input
          type="checkbox"
          role="switch"
          checked={shown}
          onChange={() => {
            timers.current.forEach(clearTimeout);
            setDemo(false);
            setShown(!visible);
          }}
        />
        <i aria-hidden="true" />
      </label>
      <ul>
        {c.rows.map(([name, meta, price, art]) => (
          <li key={name}>
            <HeroCached src={`/assets/card-${art}-300.webp`}>
              <img
                src={`/assets/card-${art}-300.webp`}
                alt=""
                width={300}
                height={419}
                loading="lazy"
              />
            </HeroCached>
            <span>
              <b>{name}</b>
              <small>{meta}</small>
            </span>
            <em>
              <span className="hv-price" aria-hidden={!shown}>
                {price}
              </span>
              <span className="hv-dots" aria-hidden="true">
                •••
              </span>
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
      <div className="pr">
        <CardPrices c={c} />
        <article className="pr-tile pr-alerts" data-reveal>
          <div className="pr-text">
            <h3>{c.alerts.title}</h3>
            <p>{c.alerts.body}</p>
          </div>
          <AlertScene c={c.alerts} />
        </article>
        <article className="pr-tile pr-hide" data-reveal>
          <div className="pr-text">
            <h3>{c.hide.title}</h3>
            <p>{c.hide.body}</p>
          </div>
          <HideValues c={c.hide} />
        </article>
      </div>
    </section>
  );
}
