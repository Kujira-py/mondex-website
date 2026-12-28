import type { Metadata, Viewport } from 'next';
import './base.css';
import { LanguageProvider } from '@/components/Language';
import { APP_STORE_ID } from '@/lib/app-store';
export const metadata: Metadata = {
  metadataBase: new URL('https://mondextcg.com'),
  robots: { index: true, follow: true },
  icons: { icon: '/assets/orbit.svg', apple: '/assets/mondex-logo-512.png' },
  // Google Search Console: proves the site is ours. Keep it, or Google drops the property.
  verification: { google: 'TV9gBCB3ENN3Vp4J4RM5SNEtfimw0rNx1f21DN4tWfI' },
  // Safari's Smart App Banner.
  other: { 'apple-itunes-app': `app-id=${APP_STORE_ID}` },
};
export const viewport: Viewport = { themeColor: '#f5f4f8' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = 'en';
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/onest-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.info .fq-body{grid-template-rows:1fr!important}.info .fq-body p{opacity:1!important;translate:none!important;visibility:visible!important}.info .fq-body,.info .fq-body>div{visibility:visible!important}`}</style>
        </noscript>
        <LanguageProvider initialLocale={locale}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
