'use client';
import { useRef, useState, type KeyboardEvent } from 'react';
import type { HomeCopy } from '../copy';
import { Heading, css } from './shared';

type Plan = { rows: readonly (readonly [string, string, string])[]; more: string };

/** What a plan includes: the same rows on both cards, line by line. */
function Included({ plan }: { plan: Plan }) {
  return (
    <>
      <dl className="pl-rows">
        {plan.rows.map(([name, value, detail]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
            {detail && <dd className="pl-detail">{detail}</dd>}
          </div>
        ))}
      </dl>
      <p className="pl-more">{plan.more}</p>
    </>
  );
}

function Plans({ c }: { c: HomeCopy['plus'] }) {
  const [yearly, setYearly] = useState(true);
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  // A radio group: one stop for Tab, the arrow keys choose.
  const onKeyDown = (event: KeyboardEvent) => {
    const next = { ArrowLeft: 0, ArrowUp: 0, Home: 0, ArrowRight: 1, ArrowDown: 1, End: 1 }[
      event.key
    ];
    if (next === undefined) return;
    event.preventDefault();
    // Arrows wrap around, as in every radio group; Home and End do not.
    const target = event.key.startsWith('Arrow') ? (yearly ? 0 : 1) : next;
    setYearly(target === 1);
    options.current[target]?.focus();
  };
  return (
    <>
      <div
        className="pl-switch"
        role="radiogroup"
        aria-label={c.billingLabel}
        data-yearly={yearly}
        onKeyDown={onKeyDown}
      >
        {c.billing.map((name, i) => {
          const checked = yearly === (i === 1);
          return (
            <button
              key={name}
              ref={(el) => {
                options.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              onClick={() => setYearly(i === 1)}
            >
              {name}
              {i === 1 && <em> {c.save}</em>}
            </button>
          );
        })}
      </div>
      <div className="pl-grid">
        <div className="pl-card" data-reveal>
          <h3>{c.free.name}</h3>
          <p className="pl-price">
            {c.free.price} <small>{c.free.per}</small>
          </p>
          <Included plan={c.free} />
        </div>
        <div className="pl-card is-plus" data-reveal>
          <h3>
            <img src="/assets/orbit.svg" alt="" width={22} height={22} /> {c.paid.name}
          </h3>
          <div aria-live="polite">
            <p className="pl-price" key={yearly ? 'y' : 'm'}>
              {yearly ? c.paid.year : c.paid.month}{' '}
              <small>{yearly ? c.paid.perYear : c.paid.perMonth}</small>
            </p>
            <p className="pl-note">{yearly ? c.paid.yearNote : c.paid.monthNote}</p>
          </div>
          <Included plan={c.paid} />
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
      </div>
      <p className="pl-invite" data-reveal>
        {c.invite} <a href="https://app.mondextcg.com/">app.mondextcg.com</a>.
      </p>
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
