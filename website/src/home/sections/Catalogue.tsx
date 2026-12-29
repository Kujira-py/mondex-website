'use client';
import type { HomeCopy } from '../copy';
import { EN_SETS, JA_SETS, SET_COUNTS } from '../sets';
import { Heading, Holo, PauseButton } from './shared';

// ——— The wall of cards ———
// Old, Japanese, everyday and rare ones mixed, no artwork twice, and never two
// of the same colour side by side. The first few are what a phone shows first.
const ROW_A = [
  'lugia',
  'houndour',
  'charizard-ja',
  'squirtle',
  'umbreon',
  'eevee',
  'gardevoir',
  'xerneas',
  'mewtwo',
  'leafeon',
  'groudon',
  'suicune',
  'mew',
  'gengar',
  'magikarp',
];
const ROW_B = [
  'bulbasaur',
  'pikachu',
  'reshiram',
  'tyranitar',
  'rayquaza',
  'blastoise',
  'aerodactyl',
  'blaziken',
  'iron-leaves',
  'dragonite',
  'giratina',
  'sylveon',
  'dialga',
  'venusaur',
  'arceus',
];

function Wall() {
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

/** The sets the app knows, English and Japanese. The label says it in words;
    the logos drifting past are the picture to it, so they are not read out. */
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
            <b>{row.label}</b>{' '}
            <span>
              {row.count}+ {c.sets[2]}
            </span>
          </p>
          <div className="sr-view" aria-hidden="true">
            <div className="sr-track">
              {/* Twice, for a loop without a seam. */}
              {[...row.sets, ...row.sets].map(([id, , w, h], i) => (
                <img
                  key={i}
                  src={`/assets/sets/${id}.webp`}
                  alt=""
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
        <PauseButton labels={c.control} />
        <p className="lead" data-reveal>
          {c.body}
        </p>
      </div>
      <Wall />
      <SetRows c={c} />
    </section>
  );
}
