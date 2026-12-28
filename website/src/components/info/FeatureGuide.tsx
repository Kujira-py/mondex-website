'use client';
import { useLanguage } from '../Language';
import { Arrow } from '../Primitives';
import { Iphone } from '@/home/Device';
import { GetApp } from '@/home/GetApp';
import { Questions } from '@/home/sections/Faq';
import { homeCopy } from '@/home/copy';
import { featureContent } from '@/lib/feature-content';
import { GUIDE_PATHS, type GuideId } from '@/lib/guides';

// The app screen beside a guide's title (public/assets/app/<name>-<locale>.webp).
const SCREENS: Partial<Record<GuideId, string>> = {
  scanner: 'scan-review',
  value: 'card',
  collection: 'cards',
  japanese: 'set',
  identify: 'set',
  editions: 'card',
  fakes: 'card',
};

export function FeatureGuide({ id }: { id: GuideId }) {
  const { locale } = useLanguage();
  const c = featureContent[id][locale];
  const de = locale === 'de';
  const home = de ? '/de/' : '/';
  const store = homeCopy[locale].store;
  const toc = de ? 'In diesem Ratgeber' : 'In this guide';
  const questions = de ? 'Häufige Fragen' : 'Common questions';
  const more = de ? 'Weitere Ratgeber' : 'More guides';
  const entries = [
    ...c.sections.map((section, i) => [`section-${i + 1}`, section.title]),
    ...(c.faq.length ? [['questions', questions]] : []),
    ['more', more],
  ];
  const links = entries.map(([anchor, title]) => (
    <li key={anchor}>
      <a href={`#${anchor}`}>{title}</a>
    </li>
  ));
  return (
    <>
      <header className="guide-head">
        <div className="guide-intro">
          <nav className="info-breadcrumb" aria-label={de ? 'Brotkrumennavigation' : 'Breadcrumb'}>
            <a href={home}>MonDex</a>
            <span aria-current="page">{c.label}</span>
          </nav>
          <h1>{c.title}</h1>
          <p>{c.intro}</p>
          <GetApp store={store} locale={locale} placement={`guide-${id}`} />
          <a className="guide-demo" href={`${home}#${c.anchor}`}>
            {c.demo}
            <Arrow />
          </a>
        </div>
        <Iphone className="guide-phone">
          <img
            src={`/assets/app/${SCREENS[id] ?? 'home'}-${locale}.webp`}
            alt=""
            width={804}
            height={1746}
          />
        </Iphone>
      </header>
      <div className="guide-body">
        <nav className="guide-toc" aria-label={toc}>
          <strong>{toc}</strong>
          <ul>{links}</ul>
        </nav>
        <details className="guide-toc-fold">
          <summary>{toc}</summary>
          <nav
            aria-label={toc}
            onClick={(event) => {
              if ((event.target as Element).closest('a'))
                event.currentTarget.closest('details')!.open = false;
            }}
          >
            <ul>{links}</ul>
          </nav>
        </details>
        <div className="info-sections">
          {c.sections.map((section, i) => (
            <section key={section.title} id={`section-${i + 1}`}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.steps && (
                <ol>
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
            </section>
          ))}
          {c.faq.length > 0 && (
            <section id="questions">
              <h2>{questions}</h2>
              <Questions key={`${id}-${locale}`} items={c.faq} />
            </section>
          )}
          <section id="more">
            <h2>{more}</h2>
            <ul className="guide-links">
              {(Object.keys(GUIDE_PATHS) as GuideId[])
                .filter((guide) => guide !== id)
                .map((guide) => (
                  <li key={guide}>
                    <a href={GUIDE_PATHS[guide][locale]}>
                      {featureContent[guide][locale].label}
                      <Arrow />
                    </a>
                  </li>
                ))}
              <li>
                <a href={`${home}#fragen`}>
                  {de ? 'Alle Fragen und Antworten' : 'All questions and answers'}
                  <Arrow />
                </a>
              </li>
            </ul>
          </section>
          <div className="guide-end">
            <GetApp store={store} locale={locale} placement={`guide-${id}-end`} />
          </div>
        </div>
      </div>
    </>
  );
}
