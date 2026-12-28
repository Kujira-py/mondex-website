'use client';
// mondextcg.com. One section per file in sections/, put together here.
// Phone-first: everything moves on the compositor, plays while it is on
// screen, can be paused, and with Reduce Motion the page is still.
import { useEffect, useRef } from 'react';
import { PageFooter } from '@/components/PageFooter';
import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/components/Language';
import { homeCopy } from './copy';
import { usePageMotion } from './motion';
import { Catalogue } from './sections/Catalogue';
import { Faq } from './sections/Faq';
import { Final } from './sections/Final';
import { Hero } from './sections/Hero';
import { Move } from './sections/Move';
import { Plus } from './sections/Plus';
import { Pokedex } from './sections/Pokedex';
import { Prices } from './sections/Prices';
import { Scanner } from './sections/Scanner';

export default function Home() {
  const { locale } = useLanguage();
  const c = homeCopy[locale];
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);
  useEffect(() => {
    document.title = c.meta.title;
  }, [c.meta.title]);
  return (
    <div className="mx" ref={page} data-tone="light">
      <a className="mx-skip" href="#inhalt">
        {c.skip}
      </a>
      <PageHeader home />
      <main id="inhalt">
        <Hero c={c} locale={locale} />
        <Scanner c={c.scan} />
        <Pokedex c={c.dex} locale={locale} />
        <Prices c={c.prices} />
        <Catalogue c={c.catalogue} />
        <Move c={c.move} />
        <Plus c={c.plus} />
        <Faq c={c.faq} />
        <Final c={c} locale={locale} />
      </main>
      <PageFooter />
    </div>
  );
}
