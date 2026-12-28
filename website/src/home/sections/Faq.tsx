'use client';
import type { HomeCopy } from '../copy';
import { Heading } from './shared';

/** Questions with their answers folded away. They are the browser's own <details>: they work without JavaScript, a closed answer is
    not read out, and searching the page finds and opens it (faq.css moves it).
    Items are [question, answer] pairs; the guides use this list, too. */
export function Questions({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <div className="fq">
      {items.map(([question, answer]) => (
        <details key={question} className="fq-item">
          <summary>
            <h3>{question}</h3>
            <span aria-hidden="true" />
          </summary>
          <div className="fq-body">
            <p>{answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function Faq({ c }: { c: HomeCopy['faq'] }) {
  return (
    <section className="fq-sec" id="fragen" data-tone="light">
      <div className="fq-grid">
        <Heading>{c.title}</Heading>
        <Questions items={c.items} />
      </div>
    </section>
  );
}
