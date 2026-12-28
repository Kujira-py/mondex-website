'use client';
import { Iphone, ScannerScreen } from '../Device';
import type { HomeCopy } from '../copy';
import { Heading, PauseButton } from './shared';

/** Scanning: the phone plays Auto by itself while it is on screen. */
export function Scanner({ c }: { c: HomeCopy['scan'] }) {
  return (
    <section className="ss is-lilac" id="scanner" data-tone="lilac" aria-labelledby="scan-title">
      <div className="sc">
        <div className="sc-copy">
          <Heading id="scan-title">{c.title}</Heading>
          <p className="lead" data-reveal>
            {c.body}
          </p>
          <p className="sc-speed" data-reveal>
            <strong>
              {c.speed[0]}&nbsp;{c.speed[1]}
            </strong>
            <span>{c.speed[2]}</span>
          </p>
          <ul className="sc-points">
            {c.points.map(([title, body]) => (
              <li key={title} data-reveal>
                <b>{title}</b>
                <span>{body}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="sc-stage" data-play data-reveal>
          <span className="sc-device">
            <Iphone className="sc-phone" dark>
              <ScannerScreen t={c.screen} />
            </Iphone>
          </span>
          <PauseButton labels={c.control} />
        </div>
      </div>
    </section>
  );
}
