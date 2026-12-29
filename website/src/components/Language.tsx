'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { localeCookie, resolveLocale, type Locale } from '@/lib/messages';
import { isGermanPath } from '@/lib/guides';
import { otherPage } from '@/lib/info-pages';
import { keepPlace, restorePlace } from '@/lib/scroll-place';

// A device-local preference for the statically hosted website.
let sessionLocale: Locale | undefined;
const languageEvent = 'mondex-language-change';
// Home, guides, contact and legal pages have an address per language (/de/… is
// German); there the path decides. The rest (invitation, 404) switch in place.
function readLocale(): Locale {
  try {
    if (isGermanPath(window.location.pathname)) return 'de';
    if (otherPage(window.location.pathname, 'de')) return 'en';
    if (sessionLocale) return sessionLocale;
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'de' || requested === 'en') return requested;
    const value = document.cookie
      .split('; ')
      .find((cookie) => cookie.startsWith(`${localeCookie}=`))
      ?.split('=')[1];
    return resolveLocale(value);
  } catch {
    return 'en';
  }
}
function subscribe(listener: () => void) {
  window.addEventListener(languageEvent, listener);
  return () => window.removeEventListener(languageEvent, listener);
}

const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
} | null>(null);

function cookieLocale() {
  try {
    return document.cookie
      .split('; ')
      .find((cookie) => cookie.startsWith(`${localeCookie}=`))
      ?.split('=')[1];
  } catch {
    return undefined;
  }
}

export function LanguageProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: Locale;
}) {
  const router = useRouter();
  // A page that exists in both languages takes its language from the URL, on
  // the server and after client navigation alike; others keep the stored choice.
  const pathname = usePathname();
  const fromPath = pathname
    ? isGermanPath(pathname)
      ? 'de'
      : otherPage(pathname, 'de')
        ? 'en'
        : undefined
    : undefined;
  const stored = useSyncExternalStore(subscribe, readLocale, () => initialLocale);
  const locale: Locale = fromPath ?? stored;
  // Shows the current page in `next`; `replace` for a redirect.
  const show = useCallback(
    (next: Locale, replace = false) => {
      sessionLocale = next;
      const query = new URLSearchParams(window.location.search);
      query.delete('lang');
      const tail = (query.size ? `?${query}` : '') + window.location.hash;
      const other = otherPage(window.location.pathname, next);
      if (other && other !== window.location.pathname) {
        router[replace ? 'replace' : 'push'](`${other}${tail}`, { scroll: false });
      } else if (window.location.search.includes('lang=')) {
        window.history.replaceState(window.history.state, '', window.location.pathname + tail);
      }
      window.dispatchEvent(new Event(languageEvent));
    },
    [router],
  );
  // A click on the switch: the only thing that stores the choice.
  const setLocale = useCallback(
    (next: Locale) => {
      try {
        document.cookie = `${localeCookie}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
      } catch {
        // The current page still switches if the browser blocks preference storage.
      }
      keepPlace();
      show(next);
    },
    [show],
  );
  // The other language of this page has rendered: back to the same place.
  useEffect(() => restorePlace(window.location.pathname), [pathname, locale]);
  useEffect(() => {
    // The 404 page sets its own language (NotFoundLanguage).
    if (document.documentElement.dataset.nf) return;
    document.documentElement.lang = locale;
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'de' || requested === 'en') {
      show(requested, true);
      return;
    }
    // A language the visitor chose before opens a page that exists in both
    // languages in that language. Only an explicit choice (the cookie), never
    // the browser's language: search engines must see each URL as it is.
    if (sessionLocale) return;
    const saved = cookieLocale();
    if ((saved === 'de' || saved === 'en') && saved !== locale) show(saved, true);
  }, [locale, show]);
  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>{children}</LanguageContext.Provider>
  );
}

// The 404 page is one file served at any address, so its language is only known
// in the browser: the path, an earlier choice, else the browser's language.
function detect404(): Locale {
  const chosen = document.documentElement.dataset.nf;
  if (chosen === 'de' || chosen === 'en') return chosen;
  if (isGermanPath(window.location.pathname)) return 'de';
  const saved = cookieLocale();
  if (saved === 'de' || saved === 'en') return saved;
  return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en';
}

export function NotFoundLanguage({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, detect404, () => 'en' as Locale);
  const setLocale = useCallback((next: Locale) => {
    document.documentElement.dataset.nf = next;
    window.dispatchEvent(new Event(languageEvent));
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    const actual = detect404();
    root.dataset.nf = actual;
    root.lang = actual;
    // Shown once it reads in the right language (prepare-pages hides it until then).
    if (locale === actual) root.classList.remove('nf-wait');
  }, [locale]);
  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('LanguageProvider is required');
  return context;
}

export function LanguageSwitch() {
  const { locale, setLocale } = useLanguage();
  return (
    <div
      className="language-switch"
      role="group"
      aria-label={locale === 'de' ? 'Sprache' : 'Language'}
    >
      <button
        type="button"
        lang="en"
        aria-label="EN, English"
        aria-pressed={locale === 'en'}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
      <button
        type="button"
        lang="de"
        aria-label="DE, Deutsch"
        aria-pressed={locale === 'de'}
        onClick={() => setLocale('de')}
      >
        DE
      </button>
    </div>
  );
}
