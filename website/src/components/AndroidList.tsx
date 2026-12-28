'use client';
// MonDex is on iPhone only. On an Android device this takes the place of the
// App Store badge and offers an email when the Android version is ready.
// Without JavaScript, and everywhere else, the children stay as they are.
import { type FormEvent, type ReactNode, useEffect, useId, useState } from 'react';
import { campaignName, visitSource } from '@/lib/app-store';
import './AndroidList.css';

const ENDPOINT = 'https://api.mondextcg.com/api/v1/waitlist';

// Runs while the HTML is read, so the badge is never drawn first on Android.
const MARK =
  "/Android/i.test(navigator.userAgent)&&document.documentElement.classList.add('is-android')";

const words = {
  en: {
    ask: 'MonDex is on iPhone for now. Shall we email you when the Android version is ready?',
    email: 'Email address',
    send: 'Send',
    sending: 'Sending…',
    done: 'Done. We’ll email you when the Android version is ready.',
    invalid: 'Please check the email address.',
    failed: 'That didn’t work. Please try again.',
    limited: 'Too many tries. Please wait a few minutes and try again.',
    only: 'We only use your address to tell you about the Android version.',
    privacy: 'Privacy policy',
    privacyHref: '/datenschutz/#android',
  },
  de: {
    ask: 'MonDex gibt es bisher fürs iPhone. Sollen wir dir schreiben, wenn die Android-Version da ist?',
    email: 'E-Mail-Adresse',
    send: 'Senden',
    sending: 'Wird gesendet…',
    done: 'Erledigt. Wir schreiben dir, wenn die Android-Version da ist.',
    invalid: 'Bitte prüf die E-Mail-Adresse.',
    failed: 'Das hat nicht geklappt. Versuch es bitte noch einmal.',
    limited: 'Zu viele Versuche. Warte ein paar Minuten und versuch es dann noch einmal.',
    only: 'Wir nutzen deine Adresse nur, um dir zur Android-Version zu schreiben.',
    privacy: 'Datenschutzerklärung',
    privacyHref: '/de/datenschutz/#android',
  },
};

type State = 'idle' | 'sending' | 'done' | 'invalid' | 'failed' | 'limited';

export function AndroidList({
  locale,
  placement,
  dark = false,
  children,
}: {
  locale: 'en' | 'de';
  placement: string;
  dark?: boolean;
  /** What everyone else sees: the badge and its note. */
  children: ReactNode;
}) {
  const t = words[locale];
  const id = useId();
  const [state, setState] = useState<State>('idle');

  // Pages opened by a click inside the site never run the inline script.
  useEffect(() => {
    if (/Android/i.test(navigator.userAgent)) document.documentElement.classList.add('is-android');
  }, []);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;
    const form = new FormData(event.currentTarget);
    setState('sending');
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.get('email'),
          website: form.get('website'),
          platform: 'android',
          source: campaignName(placement, visitSource),
          locale,
        }),
        signal: AbortSignal.timeout(20_000),
      });
      setState(
        response.ok
          ? 'done'
          : response.status === 429
            ? 'limited'
            : response.status === 422
              ? 'invalid'
              : 'failed',
      );
    } catch {
      setState('failed');
    }
  }

  const problem = state === 'invalid' || state === 'failed' || state === 'limited';

  return (
    <>
      <script
        type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: MARK }}
      />
      <div className="android-list-else">{children}</div>
      <div className={`android-list ${dark ? 'is-dark' : ''}`}>
        {state === 'done' ? (
          /* The form is gone: focus goes to the answer, which is then read out. */
          <p
            className="android-list-done"
            role="status"
            tabIndex={-1}
            ref={(el) => el?.focus({ preventScroll: true })}
          >
            {t.done}
          </p>
        ) : (
          <form onSubmit={send}>
            <label className="android-list-ask" id={`${id}ask`} htmlFor={`${id}email`}>
              {t.ask}
            </label>
            <div className="android-list-row">
              <input
                id={`${id}email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={t.email}
                aria-label={t.email}
                aria-invalid={state === 'invalid' || undefined}
                aria-describedby={`${id}ask ${id}note`}
              />
              <button type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? t.sending : t.send}
              </button>
            </div>
            {/* Hidden from people; only automated senders fill it in. */}
            <input
              className="android-list-trap"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <p className="android-list-problem" role="alert">
              {problem ? t[state] : ''}
            </p>
            <p className="android-list-note" id={`${id}note`}>
              {t.only} <a href={t.privacyHref}>{t.privacy}</a>
            </p>
          </form>
        )}
      </div>
    </>
  );
}
