'use client';
import type { HomeCopy } from '../copy';
import { Heading } from './shared';

/** Collections kept elsewhere so far, and what MonDex does with them. */
export function Move({ c }: { c: HomeCopy['move'] }) {
  return (
    <section className="mv" data-tone="light">
      <div className="sec-head">
        <Heading>{c.title}</Heading>
        <p className="lead" data-reveal>
          {c.body}
        </p>
      </div>
      <ul className="mv-formats">
        {c.formats.map((format) => (
          <li key={format}>{format}</li>
        ))}
      </ul>
    </section>
  );
}
