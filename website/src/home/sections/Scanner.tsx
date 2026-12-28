'use client';
import { CardArt, Iphone, SCAN_ART, ScannerScreen } from '../Device';
import type { HomeCopy } from '../copy';
import { Heading, PauseButton } from './shared';

/** Scanning: the phone plays Auto by itself while it is on screen, and every
    card it recognises joins the row beside it. */
export function Scanner({ c }: { c: HomeCopy['scan'] }) {
  return (
    <section className="ss is-lilac" id="scanner" data-tone="lilac" aria-labelledby="scan-title">
      <div className="sc">
        <div className="sc-copy">
          <Heading id="scan-title">{c.title}</Heading>
          <p className="lead" data-reveal>
            {c.body}
          </p>
          <p className="sc-time" data-reveal>
            <strong>
              {c.speed[0]}&nbsp;{c.speed[1]}
            </strong>
            <span>{c.speed[2]}</span>
          </p>
          <ul className="sc-points" data-reveal>
            {c.points.map(([title, body]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{body}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="sc-stage" data-play data-reveal>
          <div className="sc-scene" role="img" aria-label={c.screen.label}>
            <Iphone className="sc-phone" dark>
              <ScannerScreen t={c.screen} />
            </Iphone>
            <div className="sc-found">
              {c.screen.cards.map(([name, , price], i) => (
                <span key={name} className="sc-slot">
                  <span className="sc-card">
                    <CardArt art={SCAN_ART[i]} />
                    <b>{name}</b>
                    <span>{price}</span>
                  </span>
                </span>
              ))}
            </div>
          </div>
          <PauseButton labels={c.control} />
        </div>
      </div>
    </section>
  );
}
