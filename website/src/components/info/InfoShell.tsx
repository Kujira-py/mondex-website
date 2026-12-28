'use client';
import { useRef, type ReactNode } from 'react';
// The home page's tokens, header, iPhone, store button, questions and footer.
import '@/home/home.css';
import '@/home/sections/shared.css';
import '@/home/sections/faq.css';
import '@/home/sections/footer.css';
import '@/app/content.css';
import { PageFooter } from '@/components/PageFooter';
import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/components/Language';
import { usePageMotion } from '@/home/motion';

/** Header, main and footer of the guide, contact and legal pages. */
export function InfoShell({ children }: { children: ReactNode }) {
  const { locale } = useLanguage();
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page); // the header's tone over the dark footer
  return (
    <div className="mx info" ref={page} data-tone="light" id="top">
      <a className="mx-skip" href="#content">
        {locale === 'en' ? 'Skip to content' : 'Zum Inhalt springen'}
      </a>
      <PageHeader />
      <main id="content" className="info-main" data-tone="light">
        {children}
      </main>
      <PageFooter />
    </div>
  );
}
