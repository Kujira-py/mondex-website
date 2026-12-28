'use client';
import type { HomeCopy } from '../copy';
import { EN_SETS, JA_SETS, SET_COUNTS } from '../sets';
import { Heading, PauseButton, Holo } from './shared';

// ——— Catalogue marquee ———
const ROW_A = [
  'charizard',
  'umbreon',
  'mew',
  'pikachu',
  'gengar',
  'rayquaza',
  'lugia',
  'sylveon',
  'eevee',
  'mewtwo',
  'gardevoir',
  'dragonite',
  'suicune',
  'giratina',
  'arceus',
];
const ROW_B = [
  'blastoise',
  'venusaur',
  'leafeon',
  'tyranitar',
  'reshiram',
  'xerneas',
  'dialga',
  'groudon',
  'blaziken',
  'aerodactyl',
  'magikarp',
  'houndour',
  'squirtle',
  'bulbasaur',
  'iron-leaves',
];

function Marquee() {
  return (
    <div className="mq" data-play data-moving aria-hidden="true">
      {[ROW_A, ROW_B].map((row, r) => (
        <div key={r} className={`mq-row mq-row${r}`}>
          <div className="mq-track">
            {[...row, ...row].map((art, i) => (
              <span key={i} className="mq-card">
                <Holo src={`/assets/card-${art}-300.webp`} w={300} strength={18} />
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** The sets the app knows, English and Japanese: two slow rows of logos. */
function SetRows({ c }: { c: HomeCopy['catalogue'] }) {
  const rows = [
    { sets: EN_SETS, label: c.sets[0], count: SET_COUNTS.en, lang: 'en' },
    { sets: JA_SETS, label: c.sets[1], count: SET_COUNTS.ja, lang: 'ja' },
  ];
  return (
    <div className="sr" data-play>
      {rows.map((row) => (
        <div key={row.lang} className={`sr-row sr-${row.lang}`}>
          <p className="sr-label">
            <b>{row.label}</b>
            <span>
              {row.count}+ {c.sets[2]}
            </span>
          </p>
          <div className="sr-view">
            <div className="sr-track">
              {/* The row runs twice for a seamless loop; only the first copy is named. */}
              {[...row.sets, ...row.sets].map(([id, name, w, h], i) => (
                <img
                  key={i}
                  src={`/assets/sets/${id}.webp`}
                  alt={i < row.sets.length ? name : ''}
                  aria-hidden={i < row.sets.length ? undefined : true}
                  width={w}
                  height={h}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Catalogue({ c }: { c: HomeCopy['catalogue'] }) {
  return (
    <section className="cg is-night" data-tone="night">
      <div className="sec-head">
        <Heading>{c.title}</Heading>
        <p className="lead" data-reveal>
          {c.body}
        </p>
      </div>
      <Marquee />
      <SetRows c={c} />
      <PauseButton labels={c.control} />
    </section>
  );
}
