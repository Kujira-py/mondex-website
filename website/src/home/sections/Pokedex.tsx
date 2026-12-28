'use client';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { HomeCopy } from '../copy';
import { isPaused } from '../motion';
import { Heading } from './shared';
import { wantsStill, whenSeen } from './whenSeen';

// ——— The app's discovery moment ———
// A silhouette, a real card, and the Pokémon gets its colour and takes its
// place in the Dex. It plays once by itself; then every silhouette is a button.
const DEX = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
/** The Pokémon that start as silhouettes, and the card that discovers each. */
const CARDS: Record<number, string> = {
  1: 'bulbasaur',
  3: 'venusaur',
  7: 'squirtle',
  9: 'blastoise',
};
const OPENING = 9;
/** Discovered before the scene starts: the same number as on the hero's phone. */
const BEFORE = 10;

// rest   the Dex, nothing on top of it
// wait   the opening silhouette, until the scene is on screen
// from   the hero lies exactly on its tile (one frame)
// lift   it grows out of its tile to the middle
// card   it makes room and the card comes in
// colour it gets its colour and its name, the counter goes up
// home   it flies back to its tile
type Phase = 'rest' | 'wait' | 'from' | 'lift' | 'card' | 'colour' | 'home';

const art = (id: number) => `/assets/pokemon-${id}-large.webp`;
const cardArt = (id: number, w: number) => `/assets/card-${CARDS[id]}-${w}.webp`;
const number = (id: number) => `#${String(id).padStart(3, '0')}`;

function Moment({ c, locale }: { c: HomeCopy['dex']; locale: 'en' | 'de' }) {
  // The markup is the scene's end: Blastoise discovered, the Dex at rest.
  const [phase, setPhase] = useState<Phase>('rest');
  const [id, setId] = useState(OPENING);
  const [found, setFound] = useState<readonly number[]>([OPENING]);
  const [asked, setAsked] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const turn = useRef(0);

  const discover = (next: number) =>
    setFound((list) => (list.includes(next) ? list : [...list, next]));

  /** Where the hero has to be to lie on its tile's artwork. */
  const aim = (next: number) => {
    const tile = scene.current?.querySelector(`[data-dex="${next}"] .dx-art`);
    if (!tile || !spot.current || !hero.current) return;
    const to = tile.getBoundingClientRect();
    const at = spot.current.getBoundingClientRect();
    const style = hero.current.style;
    style.setProperty('--tx', `${to.left + to.width / 2 - at.left - at.width / 2}px`);
    style.setProperty('--ty', `${to.top + to.height / 2 - at.top - at.height / 2}px`);
    style.setProperty('--ts', String(to.width / at.width));
  };

  /** Runs the steps one after the other; the visitor's pause ends them at once. */
  const run = (next: number, steps: readonly (readonly [number, () => void])[]) => {
    window.clearTimeout(timer.current);
    const [step, ...rest] = steps;
    if (!step) return;
    timer.current = window.setTimeout(() => {
      if (isPaused()) {
        discover(next);
        setPhase('rest');
        return;
      }
      step[1]();
      run(next, rest);
    }, step[0]);
  };
  const home = (next: number) =>
    [
      () => {
        aim(next);
        setPhase('home');
      },
      () => setPhase('rest'),
    ] as const;
  const play = (next: number, first: number) => {
    const [back, rest] = home(next);
    run(next, [
      [first, () => setPhase('card')],
      [
        1150,
        () => {
          discover(next);
          setPhase('colour');
        },
      ],
      [1900, back],
      [760, rest],
    ]);
  };
  const start = async (next: number) => {
    setAsked(true);
    const mine = ++turn.current;
    window.clearTimeout(timer.current);
    if (phase !== 'rest') {
      // Another silhouette before this one is done: this one is discovered.
      discover(id);
      setPhase('rest');
    }
    if (wantsStill() || isPaused()) {
      discover(next);
      return;
    }
    const picture = new Image();
    picture.src = art(next);
    await Promise.race([
      picture.decode().catch(() => {}),
      new Promise((done) => setTimeout(done, 900)),
    ]);
    if (mine !== turn.current) return;
    flushSync(() => {
      setId(next);
      setPhase('from');
    });
    aim(next);
    hero.current?.getBoundingClientRect();
    setPhase('lift');
    play(next, 640);
  };
  const skip = () => {
    const [back, rest] = home(id);
    discover(id);
    run(id, [
      [0, back],
      [760, rest],
    ]);
  };

  const opening = useRef(play);
  useEffect(() => {
    if (wantsStill()) return undefined;
    const stop = whenSeen(scene.current, 0.55, {
      ready: () => {
        setFound([]);
        setPhase('wait');
      },
      run: () => opening.current(OPENING, 450),
    });
    const running = timer;
    return () => {
      stop?.();
      window.clearTimeout(running.current);
    };
  }, []);

  const count = (BEFORE + found.length).toLocaleString(locale === 'de' ? 'de-DE' : 'en-US');
  const left = Object.keys(CARDS).length - found.length;
  const known = found.includes(id);
  return (
    <div className="dx-scene" data-phase={phase} ref={scene}>
      <p className="dx-count" role="status" aria-live={asked ? 'polite' : 'off'}>
        {asked ? (
          <span className="dx-say">
            {c.moment}: {c.names[found[found.length - 1]]}.{' '}
          </span>
        ) : null}
        <b key={count}>{count}</b> <span>{c.counter}</span>
      </p>
      <div className="dx-stage">
        <ol className="dx-grid" role="list">
          {DEX.map((n) => {
            const card = n in CARDS;
            const seen = !card || found.includes(n);
            const inside = (
              <>
                <span className="dx-no">{number(n)}</span>
                <span className="dx-art">
                  {card ? <TileArt id={n} className="is-shadow" /> : null}
                  <TileArt id={n} className={seen ? '' : 'is-hidden'} />
                </span>
                <span className="dx-name">
                  {seen ? c.names[n] : c.undiscovered}
                  {seen ? <span className="dx-say"> {c.discovered}</span> : null}
                </span>
              </>
            );
            return (
              <li key={n} data-dex={n} className={n === id ? 'is-current' : ''}>
                {card ? (
                  <button
                    type="button"
                    className={`dx-tile ${seen ? '' : 'is-open'}`}
                    aria-describedby={seen ? undefined : 'dx-hint'}
                    onClick={() => start(n)}
                  >
                    {inside}
                  </button>
                ) : (
                  <div className="dx-tile">{inside}</div>
                )}
              </li>
            );
          })}
        </ol>
        <div className="dx-moment" aria-hidden="true" onClick={skip}>
          <p className="dx-kicker">{c.moment}</p>
          <div className="dx-spot" ref={spot}>
            <div className="dx-hero" ref={hero}>
              <img
                key={`s${id}`}
                className="is-shadow"
                src={art(id)}
                alt=""
                width={475}
                height={475}
                loading="lazy"
                decoding="async"
              />
              <img
                key={`c${id}`}
                className={known ? '' : 'is-hidden'}
                src={art(id)}
                alt=""
                width={475}
                height={475}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="dx-card">
              <img
                key={id}
                src={cardArt(id, 300)}
                srcSet={`${cardArt(id, 300)} 300w, ${cardArt(id, 460)} 460w`}
                sizes="(min-width: 900px) 236px, 36vw"
                alt=""
                width={460}
                height={643}
                loading="lazy"
                decoding="async"
              />
              <span className="dx-foil" />
            </div>
          </div>
          <p className="dx-title">
            <b className={known ? '' : 'is-unknown'} key={known ? id : 0}>
              {known ? c.names[id] : c.undiscovered}
            </b>
            <span>{number(id)}</span>
          </p>
        </div>
      </div>
      <p className="dx-hint" id="dx-hint">
        {left > 0 ? c.hint : c.done}
      </p>
    </div>
  );
}

function TileArt({ id, className }: { id: number; className: string }) {
  return (
    <img
      className={className}
      src={`/assets/pokemon-${id}-160.webp`}
      srcSet={`/assets/pokemon-${id}-160.webp 160w, /assets/pokemon-${id}.webp 320w`}
      sizes="(min-width: 760px) 140px, 25vw"
      alt=""
      width={320}
      height={320}
      loading="lazy"
      decoding="async"
    />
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
      <Moment c={c} locale={locale} />
    </section>
  );
}
