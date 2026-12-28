'use client';
import { useLanguage } from '@/components/Language';
import type { HomeCopy } from '../copy';
import { Iphone } from '../Device';
import { Heading, Holo } from './shared';

// The Japanese and the English printing of the same card.
const TWINS = ['charizard', 'charizard-ja'] as const;

// The app's own widget views (mobile/targets/widgets), drawn with example data.
const WIDGETS = [
  ['collection', 510],
  ['goal', 510],
  ['cards', 1092],
] as const;

/** Collections kept elsewhere so far, and what MonDex does with them. */
export function Move({ c }: { c: HomeCopy['move'] }) {
  const { locale } = useLanguage();
  return (
    <section className="mv" id="umzug" data-tone="light">
      <div className="mv-top">
        <div className="mv-copy">
          <Heading>{c.title}</Heading>
          <p className="lead" data-reveal>
            {c.body}
          </p>
          <ul className="mv-formats" data-reveal>
            {c.formats.map(([name, type]) => (
              <li key={name}>
                {name} <span>{type}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mv-stage" data-reveal>
          <Iphone className="mv-phone">
            <img
              className="mv-shot"
              src={`/assets/app/import-${locale}.webp`}
              alt=""
              width={804}
              height={1746}
              loading="lazy"
              decoding="async"
            />
          </Iphone>
        </div>
      </div>

      <div className="mv-row is-twins" data-reveal>
        <div>
          <h3>{c.twins.title}</h3>
          <p>{c.twins.body}</p>
        </div>
        <ul className="mv-twins">
          {c.twins.cards.map(([language, set, number], i) => (
            <li key={language}>
              <Holo
                src={`/assets/card-${TWINS[i]}-460.webp`}
                srcSet={`/assets/card-${TWINS[i]}-300.webp 300w, /assets/card-${TWINS[i]}-460.webp 460w`}
                sizes="(min-width: 960px) 190px, 110px"
              />
              <p>
                <b>{language}</b>
                <span>{set}</span>
                <span>{number}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mv-row" data-reveal>
        <div>
          <h3>{c.widgets.title}</h3>
          <p>{c.widgets.body}</p>
        </div>
        <div className="mv-widgets" aria-hidden="true">
          {WIDGETS.map(([name, width]) => (
            <img
              key={name}
              className={`mv-w-${name}`}
              src={`/assets/widget-${name}-${locale}.webp`}
              alt=""
              width={width}
              height={510}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
