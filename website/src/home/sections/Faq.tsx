'use client';
import { useId, useState } from 'react';
import type { HomeCopy } from '../copy';
import { Heading } from './shared';

// ——— FAQ ———
export function Questions({ items }: { items: readonly (readonly string[])[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="fq" data-reveal>
      {items.map((item, i) => (
        <div key={item[0]} className={`fq-item ${open === i ? 'is-open' : ''}`}>
          <h3>
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item[0]}
              <span aria-hidden="true" />
            </button>
          </h3>
          <div className="fq-body" id={`${id}-${i}`} role="region">
            <div>
              <p>{item[1]}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Faq({ c }: { c: HomeCopy['faq'] }) {
  return (
    <section className="fq-sec" id="fragen" data-tone="light">
      <div className="sec-head">
        <Heading>{c.title}</Heading>
      </div>
      <Questions items={c.items} />
    </section>
  );
}
