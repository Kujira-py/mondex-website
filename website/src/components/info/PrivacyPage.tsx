'use client';
import type { ReactNode } from 'react';
import { useLanguage } from '../Language';
import type { Locale } from '@/lib/messages';
import {
  Fill,
  InfoIntro,
  InfoSections,
  Local,
  Mail,
  Out,
  PRIVACY_LAST_UPDATED,
  Rows,
  formatDate,
  operator,
  type InfoSection,
} from './shared';

const GITHUB_PRIVACY =
  'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';
const APPLE_PRIVACY = 'https://www.apple.com/legal/privacy/';
const REVENUECAT_PRIVACY = 'https://www.revenuecat.com/privacy';
const ACCOUNT_SITE = 'https://app.mondextcg.com/';

type PrivacyCopy = {
  label: string;
  title: string;
  intro: ReactNode;
  updated: string;
  framework: ReactNode;
  summaryTitle: string;
  summary: string;
  toc: string;
  sections: InfoSection[];
};

const copy: Record<Locale, PrivacyCopy> = {
  en: {
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    intro: (
      <>
        What the MonDex website and app collect, why we need it, where it’s kept and how you stay in
        control. If anything here is unclear, email us at <Mail subject="Privacy" />.
      </>
    ),
    updated: 'Last updated',
    framework: <>This policy follows the EU General Data Protection Regulation (GDPR).</>,
    summaryTitle: 'The short version',
    summary:
      'The website works without an account and only remembers your language. For the app, we store your account, your collection and how scanning and MonDex Plus are used on our server. We don’t keep the pictures you scan. There is no advertising, and we don’t sell your data.',
    toc: 'On this page',
    sections: [
      {
        id: 'responsible',
        title: 'Who is responsible',
        body: (
          <>
            <p>
              <Fill>{operator.name}</Fill>, <Fill>{operator.address}</Fill>, is responsible for the
              personal data described on this page. It covers the MonDex app, mondextcg.com and
              app.mondextcg.com.
            </p>
            <p>
              We are based in Kosovo, outside the EU and Switzerland. The European Commission has
              not decided that data protection in Kosovo is equivalent to the EU’s. We follow the
              GDPR all the same.
            </p>
            <p>
              You can reach us about anything in this policy at <Mail subject="Privacy" />. Our full
              details are in the <Local to="/impressum">Legal Notice</Local>.
            </p>
          </>
        ),
      },
      {
        id: 'legal-basis',
        title: 'Why we may use your data',
        body: (
          <>
            <ul>
              <li>
                <strong>To provide MonDex to you</strong> (Art. 6(1)(b) GDPR): account, collection,
                scanning, price alerts, the Welcome Week, MonDex Plus, invitations and support.
              </li>
              <li>
                <strong>Because we have a legitimate interest</strong> in a safe app that keeps
                improving (Art. 6(1)(f) GDPR): error reports, usage statistics, protection against
                misuse and running this website.
              </li>
              <li>
                <strong>With your consent</strong> (Art. 6(1)(a) GDPR): news from MonDex by
                notification, and the email when MonDex comes to Android. You can withdraw your
                consent at any time. What we did before that stays lawful.
              </li>
            </ul>
            <p>
              For an account we need an email address or Sign in with Apple or Google. Everything
              else you enter is optional. We don’t make automated decisions that have legal effects
              for you.
            </p>
            <h3>You can object</h3>
            <p>
              <strong>
                Where we use data because of a legitimate interest, you can object at any time, for
                reasons that arise from your situation. Email us at <Mail subject="Data request" />.
              </strong>
            </p>
          </>
        ),
      },
      {
        id: 'website',
        title: 'The website',
        body: (
          <>
            <h3>Hosting</h3>
            <p>
              mondextcg.com is hosted on GitHub Pages. To deliver it, GitHub processes technical
              request data such as your IP address, browser information and the requested address.
              See the <Out href={GITHUB_PRIVACY}>GitHub General Privacy Statement</Out> for more
              information.
            </p>
            <h3>Language</h3>
            <p>
              When you choose English or German, this website saves the cookie “mondex-language” for
              up to one year. It contains only your language and is not used for tracking. You can
              delete it in your browser settings.
            </p>
            <p>
              Fonts, pictures and scripts come from our own website. We use no advertising or
              analytics services here.
            </p>
            <h3>Links to the App Store</h3>
            <p>
              Our links to the App Store carry a label: which button you tapped and, if the link
              that brought you to us names where it was posted (for example “?from=tiktok”), that
              too. We store nothing on your device for this. Apple only shows us totals, such as the
              number of downloads, not who you are.
            </p>
          </>
        ),
      },
      {
        id: 'android',
        title: 'Email when MonDex comes to Android',
        body: (
          <>
            <p>
              On an Android phone you can leave your email address on this website so that we can
              tell you when MonDex is available for Android. This is optional. In our database at
              Render we store your email address, the language of the page, “Android” as the
              platform, the time, and where the form was: the place on the website and, if the link
              that brought you to us names it, where that link was posted. We use your address only
              for this one message, and it doesn’t create an account.
            </p>
            <p>
              The basis is your consent. To withdraw it, email us at <Mail subject="Android" /> and
              we’ll delete your address.
            </p>
          </>
        ),
      },
      {
        id: 'account',
        title: 'Your MonDex account',
        body: (
          <>
            <p>You can create an account in one of two ways.</p>
            <h3>Email and password</h3>
            <p>
              We store your password only as a hash, never in readable form. To confirm your email
              address, we send you a 6-digit code that’s valid for 15 minutes.
            </p>
            <h3>Sign in with Apple or Google</h3>
            <p>
              We receive your account identifier, your verified email address and, if you share it,
              your name. We never see your Apple or Google password. If you use Apple’s “Hide My
              Email”, we only see the relay address Apple creates for you.
            </p>
            <h3>Your profile</h3>
            <p>
              If you like, you can add a display name, a short bio (up to 280 characters) and a
              profile photo. We also store your display currency, your default card condition and
              when you last used MonDex.
            </p>
          </>
        ),
      },
      {
        id: 'collection',
        title: 'Your collection',
        body: (
          <>
            <p>
              Your collection is stored on our server, so it’s there on any phone you sign in on. It
              includes the cards you own and the details you enter:
            </p>
            <ul>
              <li>quantity, condition, language and when you added a card</li>
              <li>grading company, grade and certificate number</li>
              <li>
                purchase price and date, sales with price and costs, and what you paid for packs
              </li>
              <li>notes</li>
              <li>where a card is kept, if a file you import names it</li>
            </ul>
            <p>We use purchase prices and sales only to show you your gains and losses.</p>
            <h3>Importing from another app</h3>
            <p>
              When you import a file, our server reads it to find your cards. We don’t store the
              file itself. The cards you add from it become part of your collection.
            </p>
          </>
        ),
      },
      {
        id: 'on-device',
        title: 'What is saved with your account, and what stays on your phone',
        body: (
          <>
            <p>
              So that a new phone finds everything again, we also store with your account: your
              lists, favourites and achievements, the layout of your Home screen, your scan
              automations, the “Hide market values” setting and what you told us you collect when
              you set up MonDex.
            </p>
            <p>Some things stay only on your phone, for example:</p>
            <ul>
              <li>scans you haven’t saved yet</li>
              <li>cover photos of your lists</li>
              <li>scanner settings, filters and sorting</li>
              <li>the data behind the widgets</li>
            </ul>
          </>
        ),
      },
      {
        id: 'scanning',
        title: 'Card scanning and photos',
        body: (
          <>
            <h3>Camera and photo library</h3>
            <p>
              The app uses your camera only while you scan. It uses your photo library only when you
              choose a picture yourself, such as a card photo, a list cover or your profile photo.
            </p>
            <h3>Recognising a card</h3>
            <p>
              MonDex recognises camera scans on your phone first, using a recognition pack it
              downloaded earlier. If the result is uncertain or the card has special printings, the
              app may send a crop of the card and recognition data to our server. Pictures you pick
              from your library are sent to our server to be recognised.
            </p>
            <p>
              We don’t store these pictures. We don’t use them to identify you, and we don’t use
              them to train AI models.
            </p>
          </>
        ),
      },
      {
        id: 'statistics',
        title: 'Usage statistics and error reports',
        body: (
          <>
            <p>To see whether MonDex works well, we store with your account:</p>
            <ul>
              <li>
                the result of each scan: card, time, duration, how certain it was and which card you
                saved. We delete it after 180 days.
              </li>
              <li>
                steps on the MonDex Plus page, such as opening it, picking a plan and buying. We
                delete them after 400 days.
              </li>
              <li>
                details of imports: which app the file came from, how many cards we found and why
                others were missing, and the column names of files we don’t know. We delete them
                after 400 days.
              </li>
            </ul>
            <p>
              We use no outside analytics services for this and don’t share these statistics for
              advertising.
            </p>
            <h3>Error reports</h3>
            <p>
              If something goes wrong in the app, it sends us an error report: the error message,
              the place in the code, your platform and app version and, if you’re signed in, your
              account ID. Email addresses and sign-in tokens are removed first.
            </p>
            <h3>Protection against misuse</h3>
            <p>
              Our server briefly counts how many requests come from one IP address, so that nobody
              can overload it. These counts are kept in memory only.
            </p>
          </>
        ),
      },
      {
        id: 'plus',
        title: 'MonDex Plus and purchases',
        body: (
          <>
            <h3>Buying Plus</h3>
            <p>
              MonDex Plus is sold through the Apple App Store. Apple takes the payment and handles
              billing under its own <Out href={APPLE_PRIVACY}>privacy policy</Out>. We never see
              your payment details. We learn what you bought and its status: the product, the store,
              when it started, when it renews or ends, and whether it was cancelled or refunded.
            </p>
            <p>
              The conditions for Plus are in our{' '}
              <Local to="/nutzungsbedingungen">Terms of Use</Local>.
            </p>
            <h3>RevenueCat</h3>
            <p>
              To check purchases and keep your Plus status up to date, we use RevenueCat
              (RevenueCat, Inc., USA). When you’re signed in, the app signs in to RevenueCat with
              the ID of your MonDex account, not with your name or email address, even if you don’t
              buy anything. For that ID, RevenueCat receives Apple’s receipts and transaction data
              and when you last used the app. With each request it also receives technical data:
              your device type, operating system and its version, app version, locale, currency,
              store country and IP address. RevenueCat tells our server when a subscription starts,
              renews, ends or is refunded. It processes this data on our behalf and not for
              advertising. Transfers to RevenueCat in the USA are based on the EU Standard
              Contractual Clauses. See{' '}
              <Out href={REVENUECAT_PRIVACY}>RevenueCat’s privacy policy</Out>.
            </p>
            <h3>Welcome Week</h3>
            <p>
              Your Welcome Week starts with your first recognised scan. We store with your account
              when it started and when it ends.
            </p>
            <h3>One per iPhone: Apple DeviceCheck</h3>
            <p>
              So that each iPhone gets only one Welcome Week, the app uses Apple’s DeviceCheck. The
              app creates a short-lived token, and our server uses it to ask Apple whether a Welcome
              Week has already started on this iPhone, and to note it there. Apple doesn’t tell us
              which device it is. The note stays with Apple for the device, even if you reinstall
              MonDex or delete your account.
            </p>
          </>
        ),
      },
      {
        id: 'invitations',
        title: 'Invitations',
        body: (
          <>
            <p>
              You find your invitation link on <Out href={ACCOUNT_SITE}>app.mondextcg.com</Out>, and
              invitations are accepted there too. You sign in with your MonDex account. The site is
              hosted by Render, and your sign-in is kept only until you close the tab. MonDex
              doesn’t email your friends and doesn’t read your contacts.
            </p>
            <p>We store:</p>
            <ul>
              <li>your invitation code</li>
              <li>who invited whom, and when</li>
              <li>the invitation’s status and the extra Plus days granted</li>
              <li>
                for new accounts and invited friends, the days on which the app was opened in the
                first weeks. For an invitation, we also count the recognised scans.
              </li>
              <li>
                for each accepted invitation, a hash of the IP address it was accepted from, not the
                address itself
              </li>
            </ul>
            <p>
              We use this only to grant rewards and to prevent misuse, such as inviting yourself.
              Neither of you sees the other’s collection.
            </p>
          </>
        ),
      },
      {
        id: 'push',
        title: 'Price alerts and notifications',
        body: (
          <>
            <p>
              You can set a price alert on a card, and MonDex tells you when its price rises above
              or drops below your target. We store the alert with your account: the card and
              printing, the target and its currency.
            </p>
            <p>
              After setup, the app asks whether it may send notifications. We use them for price
              alerts, for a reminder before your Welcome Week ends and, only if you turn it on, for
              news from MonDex. You can turn news off at any time in the app under Settings → News
              from MonDex, and all notifications in your phone’s settings.
            </p>
            <p>
              If you allow notifications, we store with your account the device token Apple gives
              your phone, together with the platform, the app’s language and your phone’s time zone.
              This way notifications arrive in your language and the reminder arrives during the
              day. Our server sends them through the Apple Push Notification service. A price alert
              contains the card and its price; the reminder can mention how many cards you added.
            </p>
            <p>
              We delete a token when you sign out on that phone, when Apple tells us it’s no longer
              valid, and when you delete your account.
            </p>
          </>
        ),
      },
      {
        id: 'what-we-dont-do',
        title: 'What we don’t do',
        body: (
          <ul>
            <li>No advertising.</li>
            <li>No tracking across apps or websites of other companies.</li>
            <li>No outside analytics or advertising services in the app or on this website.</li>
            <li>No selling or renting of your personal data.</li>
          </ul>
        ),
      },
      {
        id: 'providers',
        title: 'Service providers and where data goes',
        body: (
          <>
            <p>
              A few service providers help us run MonDex. They handle data for the purpose listed:
            </p>
            <Rows
              items={[
                [
                  'Render',
                  'App server and database (region: Oregon, USA), and hosting of app.mondextcg.com.',
                ],
                [
                  'Cloudflare',
                  'Delivers the recognition pack to your phone and passes requests to api.mondextcg.com on to our server. Cloudflare sees your IP address.',
                ],
                [
                  'Amazon Web Services',
                  'Stores our own copies of card pictures (region: Frankfurt, Germany).',
                ],
                [
                  'Titan',
                  'Sends our emails, such as sign-up and password-reset codes, and receives the emails you send us.',
                ],
                [
                  'Sentry',
                  'Receives error reports from our server and the app, so we can find and fix problems. Email addresses, passwords, sign-in tokens, IP addresses and the content of your requests are removed or never sent.',
                ],
                [
                  'Apple',
                  'App Store and billing, notifications, DeviceCheck, and Sign in with Apple if you choose it.',
                ],
                ['Google', 'Sign in with Google, only if you choose it.'],
                [
                  'RevenueCat',
                  <>
                    Subscription status for MonDex Plus (see{' '}
                    <a className="info-link" href="#plus">
                      MonDex Plus and purchases
                    </a>
                    ).
                  </>,
                ],
                ['GitHub', 'Hosts this website.'],
              ]}
            />
            <h3>Card pictures</h3>
            <p>
              The app loads card pictures and set logos directly from the servers that offer them:
              pokemontcg.io, TCGplayer, TCGdex, scrydex, Limitless TCG (DigitalOcean), Amazon Web
              Services and our own server. If we don’t know a card’s illustrator, the app looks it
              up in a public card list on GitHub. These providers see your IP address and which
              picture or list is loaded, but not your MonDex account.
            </p>
            <h3>Card data and prices</h3>
            <p>
              Our server gets card data, prices and exchange rates from pokemontcg.io, TCGdex,
              TCGplayer (through tcgcsv.com), pokemonpricetracker.com and open.er-api.com. None of
              your personal data is sent to them.
            </p>
            <h3>International transfers</h3>
            <p>
              Most of these service providers are based, or process data, outside the EU and
              Switzerland, mainly in the USA: Render, Cloudflare, Amazon Web Services, Sentry,
              Apple, Google, RevenueCat and GitHub. Titan is based in the Cayman Islands.
            </p>
            <p>
              Where the recipient is certified under the EU-US Data Privacy Framework (and, for data
              from Switzerland, the Swiss-US Data Privacy Framework), transfers are based on that
              framework. Otherwise, they are covered by the EU Standard Contractual Clauses
              (Commission Decision 2021/914), with the adaptations required for Switzerland, which
              are part of each provider’s data processing agreement.
            </p>
          </>
        ),
      },
      {
        id: 'emails',
        title: 'Emails we send',
        body: (
          <>
            <p>We only email you when there’s a reason to:</p>
            <ul>
              <li>a code to confirm your email address when you sign up</li>
              <li>a note if you sign up with an address that already has an account</li>
              <li>a code when you reset your password</li>
              <li>one message when MonDex comes to Android, if you asked for it on this website</li>
              <li>an answer when you write to us</li>
            </ul>
            <p>There are no marketing emails beyond that.</p>
          </>
        ),
      },
      {
        id: 'retention',
        title: 'How long we keep data',
        body: (
          <Rows
            items={[
              [
                'Account and collection',
                'Until you delete them. The history of your additions, removals and sales stays until you delete your account.',
              ],
              ['Lists, favourites, achievements and settings', 'Until you delete your account.'],
              ['Sign-up codes', 'Expire after 15 minutes.'],
              ['Password-reset codes', 'Expire after 30 minutes.'],
              ['Scan results', '180 days.'],
              ['Steps on the MonDex Plus page and import details', '400 days.'],
              [
                'MonDex Plus status',
                <>
                  As long as your account exists. Deleting your MonDex account doesn’t delete your
                  purchase history at RevenueCat, which stays stored there under the ID of your
                  former account. Email us at <Mail subject="Data request" /> and we’ll have it
                  deleted there too.
                </>,
              ],
              ['Welcome Week and invitations', 'Until you delete your account.'],
              ['DeviceCheck', 'Kept by Apple with the device, not with your account.'],
              ['Price alerts', 'Until you remove the alert or delete your account.'],
              [
                'Device token for notifications',
                'Until you sign out on that phone, Apple reports the token as invalid, or you delete your account.',
              ],
              ['Problem reports from the app', 'Until you delete your account.'],
              [
                'Email address for the Android message',
                'Until the message has been sent or you withdraw your consent.',
              ],
              [
                'Server logs',
                'No more than 30 days. They contain, for example, your IP address, the time and the address requested.',
              ],
              ['Database backups', 'Deleted data can remain in backups for up to 7 days.'],
            ]}
          />
        ),
      },
      {
        id: 'your-rights',
        title: 'Your rights and controls in the app',
        body: (
          <>
            <p>You can do most of this yourself, right in the app:</p>
            <ul>
              <li>Export your collection as CSV or JSON.</li>
              <li>Edit your profile at any time.</li>
              <li>Deactivate your account. This is reversible: signing in again restores it.</li>
              <li>
                Delete your account permanently. This removes your collection, your sign-in data and
                the statistics stored with your account. If you use Sign in with Apple, we also
                revoke MonDex’s access with Apple.
              </li>
              <li>
                Cancel MonDex Plus in your iPhone’s settings. Deleting your MonDex account doesn’t
                cancel a subscription.
              </li>
              <li>
                Turn off news in the app and notifications in your phone’s settings, and remove
                price alerts.
              </li>
            </ul>
            <p>
              You can also email us at <Mail subject="Data request" /> to access, correct, delete or
              port your data, to have its use restricted, to object to it or to withdraw your
              consent. And you have the right to complain to a data protection authority, in
              particular the one in the EU country where you live or, if you live in Switzerland,
              the Federal Data Protection and Information Commissioner (FDPIC).
            </p>
          </>
        ),
      },
      {
        id: 'security',
        title: 'Security',
        body: (
          <p>
            All connections use HTTPS. Passwords are stored only as hashes, codes work only once,
            and your sign-in token is kept in your phone’s secure storage.
          </p>
        ),
      },
      {
        id: 'children',
        title: 'Children',
        body: (
          <p>
            You need to be at least 16 to create a MonDex account. If you’re younger, you need the
            consent of a parent or guardian. If you think a child under 16 has given us personal
            data without that consent, email us at <Mail subject="Privacy" /> and we’ll delete it.
          </p>
        ),
      },
      {
        id: 'contact',
        title: 'Contacting us',
        body: (
          <>
            <p>
              Contact links on this website open your own email app. When you write to us, we use
              your email address and your message to answer you. Only include what’s needed to
              explain the issue, and never send your password.
            </p>
            <p>
              Emails you send us are received and stored by our email provider, Titan. We don’t
              delete them after a fixed period. If you’d like us to delete your emails, just ask.
            </p>
            <p>
              If you report a problem in the app, we store your message with your account and also
              send it to our own mailbox, with your name and email address so we can reply.
            </p>
          </>
        ),
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        body: (
          <p>
            When we change this policy, we’ll update the date at the top of this page. If a change
            matters for how we handle your data, we’ll also tell you in the app or by email.
          </p>
        ),
      },
    ],
  },
  de: {
    label: 'Datenschutz',
    title: 'Datenschutzerklärung',
    intro: (
      <>
        Was die MonDex-Website und -App erfassen, wofür wir es brauchen, wo es gespeichert wird und
        wie du die Kontrolle behältst. Wenn etwas unklar ist, schreib uns an{' '}
        <Mail subject="Datenschutz" />.
      </>
    ),
    updated: 'Zuletzt geändert',
    framework: <>Diese Erklärung richtet sich nach der EU-Datenschutz-Grundverordnung (DSGVO).</>,
    summaryTitle: 'Kurz gesagt',
    summary:
      'Die Website funktioniert ohne Konto und merkt sich nur deine Sprache. Für die App speichern wir auf unserem Server dein Konto, deine Sammlung und wie Scanner und MonDex Plus genutzt werden. Die Bilder, die du scannst, behalten wir nicht. Es gibt keine Werbung, und wir verkaufen deine Daten nicht.',
    toc: 'Auf dieser Seite',
    sections: [
      {
        id: 'responsible',
        title: 'Wer verantwortlich ist',
        body: (
          <>
            <p>
              Für die personenbezogenen Daten, die diese Seite beschreibt, ist{' '}
              <Fill>{operator.name}</Fill>, <Fill>{operator.address}</Fill>, verantwortlich. Sie
              gilt für die MonDex-App, mondextcg.com und app.mondextcg.com.
            </p>
            <p>
              Unser Sitz ist im Kosovo, außerhalb der EU und der Schweiz. Die EU-Kommission hat für
              den Kosovo nicht festgestellt, dass der Datenschutz dort dem der EU gleichwertig ist.
              Wir richten uns trotzdem nach der DSGVO.
            </p>
            <p>
              Bei allen Fragen zu dieser Erklärung erreichst du uns unter{' '}
              <Mail subject="Datenschutz" />. Alle Angaben zu uns findest du im{' '}
              <Local to="/impressum">Impressum</Local>.
            </p>
          </>
        ),
      },
      {
        id: 'legal-basis',
        title: 'Warum wir deine Daten nutzen dürfen',
        body: (
          <>
            <ul>
              <li>
                <strong>Um dir MonDex anzubieten</strong> (Art. 6 Abs. 1 b DSGVO): Konto, Sammlung,
                Scannen, Preisalarme, Welcome Week, MonDex Plus, Einladungen und Hilfe bei Fragen.
              </li>
              <li>
                <strong>Weil wir ein berechtigtes Interesse</strong> an einer sicheren App haben,
                die besser wird (Art. 6 Abs. 1 f DSGVO): Fehlerberichte, Nutzungsstatistik, Schutz
                vor Missbrauch und der Betrieb dieser Website.
              </li>
              <li>
                <strong>Mit deiner Einwilligung</strong> (Art. 6 Abs. 1 a DSGVO): Neuigkeiten von
                MonDex per Mitteilung und die E-Mail, wenn MonDex für Android erscheint. Du kannst
                deine Einwilligung jederzeit widerrufen. Was wir vorher getan haben, bleibt
                rechtmäßig.
              </li>
            </ul>
            <p>
              Für ein Konto brauchen wir eine E-Mail-Adresse oder deine Anmeldung mit Apple oder
              Google. Alles andere, was du einträgst, ist freiwillig. Entscheidungen, die für dich
              rechtliche Folgen haben, treffen wir nicht automatisch.
            </p>
            <h3>Du kannst widersprechen</h3>
            <p>
              <strong>
                Nutzen wir Daten wegen eines berechtigten Interesses, kannst du dem jederzeit
                widersprechen, aus Gründen, die sich aus deiner Situation ergeben. Schreib uns an{' '}
                <Mail subject="Datenanfrage" />.
              </strong>
            </p>
          </>
        ),
      },
      {
        id: 'website',
        title: 'Die Website',
        body: (
          <>
            <h3>Hosting</h3>
            <p>
              mondextcg.com liegt bei GitHub Pages. Um die Website auszuliefern, verarbeitet GitHub
              technische Anfragedaten wie deine IP-Adresse, Browserinformationen und die aufgerufene
              Adresse. Weitere Informationen findest du in der{' '}
              <Out href={GITHUB_PRIVACY}>Datenschutzerklärung von GitHub</Out>.
            </p>
            <h3>Sprache</h3>
            <p>
              Wenn du Englisch oder Deutsch auswählst, speichert diese Website das Cookie
              „mondex-language“ für bis zu ein Jahr. Es enthält nur deine Sprache und dient nicht
              dem Tracking. Du kannst es in deinen Browsereinstellungen löschen.
            </p>
            <p>
              Schriften, Bilder und Skripte kommen von unserer eigenen Website. Werbe- oder
              Analysedienste nutzen wir hier nicht.
            </p>
            <h3>Links zum App Store</h3>
            <p>
              Unsere Links zum App Store enthalten eine Kennung: welchen Knopf du angetippt hast
              und, wenn der Link zu uns nennt, wo er stand (zum Beispiel „?from=tiktok“), auch das.
              Auf deinem Gerät speichern wir dafür nichts. Apple zeigt uns nur Summen, etwa die Zahl
              der Downloads, nicht, wer du bist.
            </p>
          </>
        ),
      },
      {
        id: 'android',
        title: 'E-Mail, wenn MonDex für Android erscheint',
        body: (
          <>
            <p>
              Auf einem Android-Handy kannst du auf dieser Website deine E-Mail-Adresse
              hinterlassen, damit wir dir schreiben, wenn es MonDex für Android gibt. Das ist
              freiwillig. In unserer Datenbank bei Render speichern wir deine E-Mail-Adresse, die
              Sprache der Seite, „Android“ als Plattform, den Zeitpunkt und wo das Formular stand:
              die Stelle auf der Website und, wenn der Link zu uns das nennt, wo dieser Link stand.
              Wir nutzen deine Adresse nur für diese eine Nachricht, und es entsteht dadurch kein
              Konto.
            </p>
            <p>
              Grundlage ist deine Einwilligung. Um sie zu widerrufen, schreib uns an{' '}
              <Mail subject="Android" />, dann löschen wir deine Adresse.
            </p>
          </>
        ),
      },
      {
        id: 'account',
        title: 'Dein MonDex-Konto',
        body: (
          <>
            <p>Du kannst ein Konto auf zwei Arten anlegen.</p>
            <h3>E-Mail und Passwort</h3>
            <p>
              Dein Passwort speichern wir nur als Hash, nie im Klartext. Um deine E-Mail-Adresse zu
              bestätigen, schicken wir dir einen 6-stelligen Code, der 15 Minuten gültig ist.
            </p>
            <h3>Mit Apple oder Google anmelden</h3>
            <p>
              Wir erhalten deine Konto-Kennung, deine bestätigte E-Mail-Adresse und, wenn du ihn
              teilst, deinen Namen. Dein Apple- oder Google-Passwort sehen wir nie. Wenn du Apples
              „E-Mail-Adresse verbergen“ nutzt, sehen wir nur die Weiterleitungsadresse, die Apple
              für dich erstellt.
            </p>
            <h3>Dein Profil</h3>
            <p>
              Wenn du möchtest, kannst du einen Anzeigenamen, eine kurze Bio (bis zu 280 Zeichen)
              und ein Profilfoto hinterlegen. Außerdem speichern wir deine Anzeigewährung, deinen
              Standard-Kartenzustand und wann du MonDex zuletzt genutzt hast.
            </p>
          </>
        ),
      },
      {
        id: 'collection',
        title: 'Deine Sammlung',
        body: (
          <>
            <p>
              Deine Sammlung wird auf unserem Server gespeichert, damit sie auf jedem Handy da ist,
              auf dem du dich anmeldest. Dazu gehören die Karten, die du besitzt, und die Angaben,
              die du einträgst:
            </p>
            <ul>
              <li>Anzahl, Zustand, Sprache und wann du eine Karte hinzugefügt hast</li>
              <li>Grading-Firma, Note und Zertifikatsnummer</li>
              <li>
                Kaufpreis und Kaufdatum, Verkäufe mit Preis und Kosten und was Packs gekostet haben
              </li>
              <li>Notizen</li>
              <li>wo eine Karte liegt, wenn eine importierte Datei das nennt</li>
            </ul>
            <p>
              Kaufpreise und Verkäufe nutzen wir nur, um dir deine Gewinne und Verluste zu zeigen.
            </p>
            <h3>Import aus einer anderen App</h3>
            <p>
              Wenn du eine Datei importierst, liest unser Server sie, um deine Karten zu finden. Die
              Datei selbst speichern wir nicht. Die Karten, die du daraus hinzufügst, gehören dann
              zu deiner Sammlung.
            </p>
          </>
        ),
      },
      {
        id: 'on-device',
        title: 'Was mit deinem Konto gespeichert wird und was auf dem Handy bleibt',
        body: (
          <>
            <p>
              Damit ein neues Handy alles wiederfindet, speichern wir bei deinem Konto auch: deine
              Listen, Favoriten und Erfolge, den Aufbau deiner Startseite, deine Scan-Automationen,
              die Einstellung „Marktwerte ausblenden“ und was du bei der Einrichtung zu deiner
              Sammlung angegeben hast.
            </p>
            <p>Manches bleibt nur auf deinem Handy, zum Beispiel:</p>
            <ul>
              <li>Scans, die du noch nicht gespeichert hast</li>
              <li>Titelbilder deiner Listen</li>
              <li>Scanner-Einstellungen, Filter und Sortierung</li>
              <li>die Daten der Widgets</li>
            </ul>
          </>
        ),
      },
      {
        id: 'scanning',
        title: 'Karten scannen und Fotos',
        body: (
          <>
            <h3>Kamera und Fotomediathek</h3>
            <p>
              Die App nutzt deine Kamera nur, während du scannst. Auf deine Fotomediathek greift sie
              nur zu, wenn du selbst ein Bild auswählst, etwa ein Kartenfoto, ein Titelbild für eine
              Liste oder dein Profilfoto.
            </p>
            <h3>Eine Karte erkennen</h3>
            <p>
              Kamerascans erkennt MonDex zuerst auf deinem Handy, mit einem vorher geladenen
              Erkennungspaket. Ist das Ergebnis unsicher oder gibt es von der Karte Sonderdrucke,
              kann die App einen Ausschnitt mit der Karte und Erkennungsmerkmale an unseren Server
              schicken. Bilder, die du aus deiner Mediathek auswählst, gehen zum Erkennen an unseren
              Server.
            </p>
            <p>
              Wir speichern diese Bilder nicht. Wir nutzen sie nicht, um dich zu identifizieren, und
              trainieren damit keine KI-Modelle.
            </p>
          </>
        ),
      },
      {
        id: 'statistics',
        title: 'Nutzungsstatistik und Fehlerberichte',
        body: (
          <>
            <p>Damit wir sehen, ob MonDex gut funktioniert, speichern wir bei deinem Konto:</p>
            <ul>
              <li>
                das Ergebnis jedes Scans: Karte, Zeitpunkt, Dauer, wie sicher es war und welche
                Karte du gespeichert hast. Nach 180 Tagen löschen wir es.
              </li>
              <li>
                Schritte auf der MonDex-Plus-Seite, etwa Öffnen, Auswahl und Kauf. Nach 400 Tagen
                löschen wir sie.
              </li>
              <li>
                Angaben zu Importen: aus welcher App die Datei kam, wie viele Karten wir gefunden
                haben und warum andere fehlten, und die Spaltennamen von Dateien, die wir nicht
                kennen. Nach 400 Tagen löschen wir sie.
              </li>
            </ul>
            <p>
              Wir nutzen dafür keine fremden Analysedienste und geben diese Statistik nicht für
              Werbung weiter.
            </p>
            <h3>Fehlerberichte</h3>
            <p>
              Geht in der App etwas schief, schickt sie uns einen Fehlerbericht: die Fehlermeldung,
              die Stelle im Programm, Plattform und App-Version und, wenn du angemeldet bist, deine
              Konto-ID. E-Mail-Adressen und Anmelde-Tokens werden vorher entfernt.
            </p>
            <h3>Schutz vor Missbrauch</h3>
            <p>
              Unser Server zählt kurz mit, wie viele Anfragen von einer IP-Adresse kommen, damit ihn
              niemand überlastet. Diese Zahlen stehen nur im Arbeitsspeicher.
            </p>
          </>
        ),
      },
      {
        id: 'plus',
        title: 'MonDex Plus und Käufe',
        body: (
          <>
            <h3>Plus kaufen</h3>
            <p>
              MonDex Plus wird über den Apple App Store verkauft. Apple wickelt Zahlung und
              Abrechnung nach seiner eigenen <Out href={APPLE_PRIVACY}>Datenschutzerklärung</Out>{' '}
              ab. Deine Zahlungsdaten sehen wir nie. Wir erfahren, was du gekauft hast und wie es
              darum steht: das Produkt, den Store, wann es begonnen hat, wann es sich verlängert
              oder endet und ob es gekündigt oder erstattet wurde.
            </p>
            <p>
              Die Bedingungen für Plus stehen in unseren{' '}
              <Local to="/nutzungsbedingungen">Nutzungsbedingungen</Local>.
            </p>
            <h3>RevenueCat</h3>
            <p>
              Um Käufe zu prüfen und deinen Plus-Status aktuell zu halten, nutzen wir RevenueCat
              (RevenueCat, Inc., USA). Wenn du angemeldet bist, meldet sich die App bei RevenueCat
              mit der ID deines MonDex-Kontos an, nicht mit deinem Namen oder deiner E-Mail-Adresse,
              auch wenn du nichts kaufst. Zu dieser ID erhält RevenueCat Apples Kaufbelege und
              Transaktionsdaten und den Zeitpunkt, zu dem du die App zuletzt genutzt hast. Mit jeder
              Anfrage erhält RevenueCat außerdem technische Daten: Gerätetyp, Betriebssystem und
              dessen Version, App-Version, Spracheinstellung, Währung, Store-Land und IP-Adresse.
              RevenueCat teilt unserem Server mit, wenn ein Abo beginnt, sich verlängert, endet oder
              erstattet wird. RevenueCat verarbeitet diese Daten in unserem Auftrag und nicht für
              Werbung. Die Übermittlung an RevenueCat in die USA stützt sich auf die
              EU-Standardvertragsklauseln. Mehr dazu in der{' '}
              <Out href={REVENUECAT_PRIVACY}>Datenschutzerklärung von RevenueCat</Out>.
            </p>
            <h3>Welcome Week</h3>
            <p>
              Deine Welcome Week beginnt mit deinem ersten erkannten Scan. Wir speichern bei deinem
              Konto, wann sie begonnen hat und wann sie endet.
            </p>
            <h3>Eine pro iPhone: Apple DeviceCheck</h3>
            <p>
              Damit jedes iPhone nur eine Welcome Week bekommt, nutzt die App Apples DeviceCheck.
              Die App erzeugt ein kurzlebiges Token. Damit fragt unser Server bei Apple nach, ob auf
              diesem iPhone schon eine Welcome Week begonnen hat, und lässt es dort vermerken. Apple
              teilt uns nicht mit, um welches Gerät es sich handelt. Der Vermerk bleibt bei Apple
              zum Gerät gespeichert, auch wenn du MonDex neu installierst oder dein Konto löschst.
            </p>
          </>
        ),
      },
      {
        id: 'invitations',
        title: 'Einladungen',
        body: (
          <>
            <p>
              Deinen Einladungslink findest du auf <Out href={ACCOUNT_SITE}>app.mondextcg.com</Out>,
              und dort werden Einladungen auch angenommen. Du meldest dich mit deinem MonDex-Konto
              an. Die Seite liegt bei Render, und deine Anmeldung bleibt nur gespeichert, bis du den
              Tab schließt. MonDex schreibt deinen Freunden keine E-Mails und liest deine Kontakte
              nicht.
            </p>
            <p>Wir speichern:</p>
            <ul>
              <li>deinen Einladungscode</li>
              <li>wer wen eingeladen hat, und wann</li>
              <li>den Stand der Einladung und die gutgeschriebenen Plus-Tage</li>
              <li>
                bei neuen Konten und Eingeladenen, an welchen Tagen die App in den ersten Wochen
                geöffnet wurde. Für eine Einladung zählen wir außerdem die erkannten Scans.
              </li>
              <li>
                zu jeder angenommenen Einladung einen Prüfwert (Hash) der IP-Adresse, von der sie
                angenommen wurde, nicht die Adresse selbst
              </li>
            </ul>
            <p>
              Wir nutzen das nur, um Prämien gutzuschreiben und Missbrauch zu verhindern, etwa
              Selbsteinladungen. Keiner von euch sieht die Sammlung des anderen.
            </p>
          </>
        ),
      },
      {
        id: 'push',
        title: 'Preisalarme und Mitteilungen',
        body: (
          <>
            <p>
              Du kannst für eine Karte einen Preisalarm setzen, und MonDex sagt dir Bescheid, wenn
              ihr Preis über dein Ziel steigt oder darunter fällt. Den Alarm speichern wir bei
              deinem Konto: Karte und Druckvariante, Zielpreis und dessen Währung.
            </p>
            <p>
              Nach der Einrichtung fragt dich die App, ob sie Mitteilungen schicken darf. Wir nutzen
              sie für Preisalarme, für eine Erinnerung, bevor deine Welcome Week endet, und, nur
              wenn du es einschaltest, für Neuigkeiten von MonDex. Neuigkeiten kannst du jederzeit
              in der App unter Einstellungen → Neuigkeiten von MonDex ausschalten, alle Mitteilungen
              in den Einstellungen deines Handys.
            </p>
            <p>
              Wenn du Mitteilungen erlaubst, speichern wir bei deinem Konto das Geräte-Token, das
              dein Handy von Apple erhält, dazu die Plattform, die Sprache der App und die Zeitzone
              deines Handys. So kommen Mitteilungen in deiner Sprache an und die Erinnerung am Tag.
              Unser Server verschickt sie über den Apple Push Notification Service. Ein Preisalarm
              enthält die Karte und ihren Preis; die Erinnerung kann nennen, wie viele Karten du
              hinzugefügt hast.
            </p>
            <p>
              Wir löschen ein Token, wenn du dich auf diesem Handy abmeldest, wenn Apple uns
              mitteilt, dass es nicht mehr gültig ist, und wenn du dein Konto löschst.
            </p>
          </>
        ),
      },
      {
        id: 'what-we-dont-do',
        title: 'Was wir nicht tun',
        body: (
          <ul>
            <li>Keine Werbung.</li>
            <li>Kein Tracking über Apps oder Websites anderer Firmen hinweg.</li>
            <li>Keine fremden Analyse- oder Werbedienste in der App oder auf dieser Website.</li>
            <li>Kein Verkauf und keine Vermietung deiner personenbezogenen Daten.</li>
          </ul>
        ),
      },
      {
        id: 'providers',
        title: 'Dienstleister und wo deine Daten liegen',
        body: (
          <>
            <p>
              Einige Dienstleister helfen uns, MonDex zu betreiben. Sie verarbeiten Daten für den
              jeweils genannten Zweck:
            </p>
            <Rows
              items={[
                [
                  'Render',
                  'App-Server und Datenbank (Region: Oregon, USA) und Hosting von app.mondextcg.com.',
                ],
                [
                  'Cloudflare',
                  'Liefert das Erkennungspaket an dein Handy aus und leitet Anfragen an api.mondextcg.com an unseren Server weiter. Cloudflare sieht dabei deine IP-Adresse.',
                ],
                [
                  'Amazon Web Services',
                  'Speichert unsere eigenen Kopien von Kartenbildern (Region: Frankfurt).',
                ],
                [
                  'Titan',
                  'Verschickt unsere E-Mails, etwa Codes für die Registrierung und zum Zurücksetzen des Passworts, und empfängt die E-Mails, die du uns schickst.',
                ],
                [
                  'Sentry',
                  'Erhält Fehlerberichte unseres Servers und der App, damit wir Probleme finden und beheben können. E-Mail-Adressen, Passwörter, Anmelde-Tokens, IP-Adressen und der Inhalt deiner Anfragen werden entfernt oder gar nicht erst gesendet.',
                ],
                [
                  'Apple',
                  'App Store und Abrechnung, Mitteilungen, DeviceCheck und „Mit Apple anmelden“, wenn du es wählst.',
                ],
                ['Google', '„Mit Google anmelden“, nur wenn du es wählst.'],
                [
                  'RevenueCat',
                  <>
                    Abo-Status für MonDex Plus (siehe{' '}
                    <a className="info-link" href="#plus">
                      MonDex Plus und Käufe
                    </a>
                    ).
                  </>,
                ],
                ['GitHub', 'Hosting dieser Website.'],
              ]}
            />
            <h3>Kartenbilder</h3>
            <p>
              Kartenbilder und Set-Logos lädt die App direkt von den Servern, die sie anbieten:
              pokemontcg.io, TCGplayer, TCGdex, scrydex, Limitless TCG (DigitalOcean), Amazon Web
              Services und unserem eigenen Server. Kennen wir den Illustrator einer Karte nicht,
              sieht die App in einer öffentlichen Kartenliste bei GitHub nach. Diese Anbieter sehen
              deine IP-Adresse und welches Bild oder welche Liste geladen wird, aber nicht dein
              MonDex-Konto.
            </p>
            <h3>Kartendaten und Preise</h3>
            <p>
              Kartendaten, Preise und Wechselkurse holt unser Server von pokemontcg.io, TCGdex,
              TCGplayer (über tcgcsv.com), pokemonpricetracker.com und open.er-api.com. Deine
              personenbezogenen Daten werden dabei nicht übermittelt.
            </p>
            <h3>Übermittlung ins Ausland</h3>
            <p>
              Die meisten dieser Dienstleister sitzen außerhalb der EU und der Schweiz oder
              verarbeiten Daten dort, vor allem in den USA: Render, Cloudflare, Amazon Web Services,
              Sentry, Apple, Google, RevenueCat und GitHub. Titan hat seinen Sitz auf den
              Kaimaninseln.
            </p>
            <p>
              Ist der Empfänger unter dem EU-US Data Privacy Framework (und für Daten aus der
              Schweiz unter dem Swiss-US Data Privacy Framework) zertifiziert, stützt sich die
              Übermittlung darauf. Andernfalls erfolgt sie auf Grundlage der
              EU-Standardvertragsklauseln (Durchführungsbeschluss 2021/914 der Kommission) mit den
              für die Schweiz nötigen Anpassungen, die Teil der Auftragsverarbeitungsvereinbarung
              des jeweiligen Anbieters sind.
            </p>
          </>
        ),
      },
      {
        id: 'emails',
        title: 'E-Mails, die wir senden',
        body: (
          <>
            <p>Wir schreiben dir nur, wenn es einen Grund gibt:</p>
            <ul>
              <li>ein Code zur Bestätigung deiner E-Mail-Adresse, wenn du dich registrierst</li>
              <li>
                ein Hinweis, wenn es für die Adresse, die du registrierst, schon ein Konto gibt
              </li>
              <li>ein Code, wenn du dein Passwort zurücksetzt</li>
              <li>
                eine Nachricht, wenn MonDex für Android erscheint und du sie auf dieser Website
                angefordert hast
              </li>
              <li>eine Antwort, wenn du uns schreibst</li>
            </ul>
            <p>Darüber hinaus gibt es keine Werbe-E-Mails.</p>
          </>
        ),
      },
      {
        id: 'retention',
        title: 'Wie lange wir Daten aufbewahren',
        body: (
          <Rows
            items={[
              [
                'Konto und Sammlung',
                'Bis du sie löschst. Der Verlauf deiner Zugänge, Abgänge und Verkäufe bleibt, bis du dein Konto löschst.',
              ],
              ['Listen, Favoriten, Erfolge und Einstellungen', 'Bis du dein Konto löschst.'],
              ['Registrierungscodes', 'Laufen nach 15 Minuten ab.'],
              ['Codes zum Zurücksetzen des Passworts', 'Laufen nach 30 Minuten ab.'],
              ['Scan-Ergebnisse', '180 Tage.'],
              ['Schritte auf der MonDex-Plus-Seite und Angaben zu Importen', '400 Tage.'],
              [
                'MonDex-Plus-Status',
                <>
                  Solange dein Konto besteht. Das Löschen deines MonDex-Kontos löscht deine
                  Kaufhistorie bei RevenueCat nicht; sie bleibt dort unter der ID deines früheren
                  Kontos gespeichert. Schreib uns an <Mail subject="Datenanfrage" />, dann lassen
                  wir sie auch dort löschen.
                </>,
              ],
              ['Welcome Week und Einladungen', 'Bis du dein Konto löschst.'],
              ['DeviceCheck', 'Bei Apple zum Gerät gespeichert, nicht bei deinem Konto.'],
              ['Preisalarme', 'Bis du den Alarm entfernst oder dein Konto löschst.'],
              [
                'Geräte-Token für Mitteilungen',
                'Bis du dich auf diesem Handy abmeldest, Apple das Token als ungültig meldet oder du dein Konto löschst.',
              ],
              ['Problemmeldungen aus der App', 'Bis du dein Konto löschst.'],
              [
                'E-Mail-Adresse für die Android-Nachricht',
                'Bis die Nachricht verschickt ist oder du deine Einwilligung widerrufst.',
              ],
              [
                'Server-Logs',
                'Höchstens 30 Tage. Darin stehen zum Beispiel deine IP-Adresse, der Zeitpunkt und die aufgerufene Adresse.',
              ],
              [
                'Sicherungskopien der Datenbank',
                'Gelöschte Daten können noch bis zu 7 Tage in Sicherungskopien stehen.',
              ],
            ]}
          />
        ),
      },
      {
        id: 'your-rights',
        title: 'Deine Rechte und Einstellungen in der App',
        body: (
          <>
            <p>Das meiste kannst du direkt in der App selbst erledigen:</p>
            <ul>
              <li>Deine Sammlung als CSV oder JSON exportieren.</li>
              <li>Dein Profil jederzeit bearbeiten.</li>
              <li>
                Dein Konto deaktivieren. Das lässt sich rückgängig machen: Wenn du dich wieder
                anmeldest, ist es wieder da.
              </li>
              <li>
                Dein Konto endgültig löschen. Dabei werden deine Sammlung, deine Anmeldedaten und
                die Statistik zu deinem Konto entfernt. Wenn du „Mit Apple anmelden“ nutzt,
                widerrufen wir außerdem den Zugriff von MonDex bei Apple.
              </li>
              <li>
                MonDex Plus in den Einstellungen deines iPhones kündigen. Das Löschen deines
                MonDex-Kontos kündigt kein Abo.
              </li>
              <li>
                Neuigkeiten in der App und Mitteilungen in den Einstellungen deines Handys
                ausschalten und Preisalarme entfernen.
              </li>
            </ul>
            <p>
              Du kannst uns auch an <Mail subject="Datenanfrage" /> schreiben, um deine Daten
              einzusehen, zu berichtigen, zu löschen oder mitzunehmen, um ihre Nutzung einschränken
              zu lassen, um ihr zu widersprechen oder um eine Einwilligung zu widerrufen. Außerdem
              hast du das Recht, dich bei einer Datenschutzbehörde zu beschweren, insbesondere in
              dem EU-Land, in dem du lebst, oder, wenn du in der Schweiz lebst, beim Eidgenössischen
              Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB).
            </p>
          </>
        ),
      },
      {
        id: 'security',
        title: 'Sicherheit',
        body: (
          <p>
            Alle Verbindungen laufen über HTTPS. Passwörter werden nur als Hash gespeichert, Codes
            funktionieren nur einmal, und dein Anmelde-Token liegt im sicheren Speicher deines
            Handys.
          </p>
        ),
      },
      {
        id: 'children',
        title: 'Kinder',
        body: (
          <p>
            Für ein MonDex-Konto musst du mindestens 16 Jahre alt sein. Bist du jünger, brauchst du
            die Zustimmung deiner Eltern oder Erziehungsberechtigten. Wenn du glaubst, dass uns ein
            Kind unter 16 Jahren ohne diese Zustimmung personenbezogene Daten gegeben hat, schreib
            uns an <Mail subject="Datenschutz" />, dann löschen wir sie.
          </p>
        ),
      },
      {
        id: 'contact',
        title: 'Kontaktaufnahme',
        body: (
          <>
            <p>
              Kontaktlinks auf dieser Website öffnen dein eigenes E-Mail-Programm. Wenn du uns
              schreibst, nutzen wir deine E-Mail-Adresse und deine Nachricht, um dir zu antworten.
              Sende nur Angaben, die zum Verständnis nötig sind, und niemals dein Passwort.
            </p>
            <p>
              E-Mails, die du uns schickst, werden bei unserem E-Mail-Anbieter Titan empfangen und
              gespeichert. Wir löschen sie nicht nach einer festen Frist. Wenn wir deine E-Mails
              löschen sollen, sag uns einfach Bescheid.
            </p>
            <p>
              Meldest du in der App ein Problem, speichern wir deine Nachricht bei deinem Konto und
              schicken sie zusätzlich an unser eigenes Postfach, mit deinem Namen und deiner
              E-Mail-Adresse, damit wir dir antworten können.
            </p>
          </>
        ),
      },
      {
        id: 'changes',
        title: 'Änderungen dieser Erklärung',
        body: (
          <p>
            Wenn wir diese Erklärung ändern, aktualisieren wir das Datum oben auf dieser Seite. Ist
            eine Änderung für den Umgang mit deinen Daten wichtig, sagen wir dir zusätzlich in der
            App oder per E-Mail Bescheid.
          </p>
        ),
      },
    ],
  },
};

export default function PrivacyPage() {
  const { locale } = useLanguage();
  const c = copy[locale];
  return (
    <>
      <InfoIntro label={c.label} title={c.title}>
        <p className="info-meta">
          <span>
            {c.updated}: <strong>{formatDate(PRIVACY_LAST_UPDATED, locale)}</strong>
          </span>
          <span>{c.framework}</span>
        </p>
        <p>{c.intro}</p>
      </InfoIntro>
      <aside className="info-summary" aria-labelledby="privacy-summary-title">
        <h2 id="privacy-summary-title">{c.summaryTitle}</h2>
        <p>{c.summary}</p>
      </aside>
      <InfoSections sections={c.sections} toc={c.toc} />
    </>
  );
}
