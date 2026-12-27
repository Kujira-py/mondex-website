'use client';
import { useEffect } from 'react';
import { useLanguage } from '../Language';
import { Arrow } from '../Primitives';
import { InfoIntro } from './shared';

// Invitations are accepted on MonDex's account site, app.mondextcg.com
// (App Review does not allow it in the iOS app). Links shared before that
// moved, mondextcg.com/i/<code>, are sent on: 404.html does it at once
// (scripts/prepare-pages.mjs), this page for /i/?code=<code>.
const ACCOUNT_SITE = 'https://app.mondextcg.com/';

const copy = {
  en: {
    label: 'Invitation',
    title: 'You’ve been invited to MonDex',
    intro:
      'Invitations are accepted on app.mondextcg.com, with the account you use in MonDex. Open the link your friend sent you, or sign in there.',
    open: 'Open app.mondextcg.com',
  },
  de: {
    label: 'Einladung',
    title: 'Du wurdest zu MonDex eingeladen',
    intro:
      'Einladungen nimmst du auf app.mondextcg.com an, mit dem Konto, das du in MonDex nutzt. Öffne den Link, den du bekommen hast, oder melde dich dort an.',
    open: 'app.mondextcg.com öffnen',
  },
};

export default function InvitePage() {
  const { locale } = useLanguage();
  const c = copy[locale];
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('code');
    if (code) window.location.replace(`${ACCOUNT_SITE}i/${encodeURIComponent(code)}`);
  }, []);
  return (
    <>
      <InfoIntro label={c.label} title={c.title}>
        <p>{c.intro}</p>
      </InfoIntro>
      <div className="guide-actions">
        <a className="button primary" href={ACCOUNT_SITE}>
          {c.open}
          <Arrow />
        </a>
      </div>
    </>
  );
}
