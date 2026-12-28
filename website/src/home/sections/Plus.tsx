'use client';
import { useState } from 'react';
import type { HomeCopy } from '../copy';
import { Heading, css } from './shared';

// ——— Plus ———
function Plans({ c }: { c: HomeCopy['plus'] }) {
  const [yearly, setYearly] = useState(true);
  return (
    <>
      <div className="pl-switch" role="radiogroup" aria-label={c.paid.name} data-reveal>
        <span className="pl-thumb" style={css({ '--x': yearly ? 1 : 0 })} />
        <button type="button" role="radio" aria-checked={!yearly} onClick={() => setYearly(false)}>
          {c.billing[0]}
        </button>
        <button type="button" role="radio" aria-checked={yearly} onClick={() => setYearly(true)}>
          {c.billing[1]} <em>{c.save}</em>
        </button>
      </div>
      <div className="pl-grid">
        <div className="pl-card" data-reveal>
          <h3>{c.free.name}</h3>
          <p className="pl-price">
            {c.free.price} <small>{c.free.per}</small>
          </p>
          <ul>
            {c.free.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="pl-card is-plus" data-reveal data-tilt="5">
          <div className="tf">
            <h3>
              <img src="/assets/orbit.svg" alt="" width={22} height={22} /> {c.paid.name}
            </h3>
            <p className="pl-price" key={yearly ? 'y' : 'm'}>
              {yearly ? c.paid.year : c.paid.month}{' '}
              <small>{yearly ? c.paid.perYear : c.paid.perMonth}</small>
            </p>
            <p className="pl-note">{yearly ? c.paid.yearNote : ' '}</p>
            <ul>
              {c.paid.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="pl-week" data-reveal>
        <div className="pl-days" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} style={css({ '--i': i })} />
          ))}
          <small>{c.days[0]}</small>
          <small>{c.days[1]}</small>
        </div>
        <p>
          <b>{c.week}</b> {c.weekNote}
        </p>
        <p>
          {c.invite[0]} {c.invite[1]} <a href="https://app.mondextcg.com/">app.mondextcg.com</a>.{' '}
          {c.invite[2]}
        </p>
      </div>
    </>
  );
}

export function Plus({ c }: { c: HomeCopy['plus'] }) {
  return (
    <section className="pl" id="plus" data-tone="light">
      <div className="sec-head is-centred">
        <Heading>{c.title}</Heading>
        <p className="lead" data-reveal>
          {c.body}
        </p>
      </div>
      <Plans c={c} />
    </section>
  );
}
