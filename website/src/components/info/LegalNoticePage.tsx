'use client';
import type { ReactNode } from 'react';
import { useLanguage } from '../Language';
import type { Locale } from '@/lib/messages';
import {
  COPYRIGHT_YEAR,
  Fill,
  InfoIntro,
  InfoSections,
  Mail,
  Out,
  Rows,
  operator,
  trademark,
  type InfoSection,
} from './shared';

type LegalCopy = {
  label: string;
  title: string;
  intro: string;
  detailsTitle: string;
  fields: {
    name: string;
    address: string;
    email: string;
    phone: string;
    register: string;
    responsible: string;
    appStore: string;
    appStoreSeller: string;
  };
  sections: InfoSection[];
};

const copy: Record<Locale, LegalCopy> = {
  en: {
    label: 'Legal Notice',
    title: 'Legal Notice',
    intro:
      'Who’s behind MonDex, how to reach us, and what to know about the prices and Pokémon content in the app and on this website. This notice applies to mondextcg.com, app.mondextcg.com and the MonDex app.',
    detailsTitle: 'Operator',
    fields: {
      name: 'Name',
      address: 'Address',
      email: 'Email',
      phone: 'Phone',
      register: 'Company register / UID / VAT',
      responsible: 'Responsible for content',
      appStore: 'App Store',
      appStoreSeller: `On the App Store, MonDex is offered under the seller name ${operator.appStoreSeller}.`,
    },
    sections: [
      {
        id: 'prices',
        title: 'Prices',
        body: (
          <p>
            Card prices in MonDex are estimates based on third-party market data. They are not
            investment advice or an offer to buy or sell.
          </p>
        ),
      },
      {
        id: 'trademarks',
        title: 'Pokémon and other trademarks',
        body: (
          <>
            <p>{trademark.en}</p>
            <p>
              Card data comes from <Out href="https://pokemontcg.io/">pokemontcg.io</Out>,{' '}
              <Out href="https://tcgdex.dev/">TCGdex</Out> and TCGplayer. Prices come from
              TCGplayer, eBay and Cardmarket.
            </p>
          </>
        ),
      },
      {
        id: 'links',
        title: 'Links to other websites',
        body: (
          <p>
            External links take you to websites operated by others. Their own privacy information
            and terms apply there. Please let us know if you find a broken or problematic link.
          </p>
        ),
      },
      {
        id: 'copyright',
        title: 'Copyright',
        body: (
          <p>
            Text and design of this website: © <Fill>{COPYRIGHT_YEAR}</Fill>{' '}
            <Fill>{operator.name}</Fill>. Card images and illustrations belong to their rights
            holders (see above).
          </p>
        ),
      },
      {
        id: 'disputes',
        title: 'Dispute resolution',
        body: (
          <p>
            We are neither obliged nor willing to take part in dispute resolution proceedings before
            a consumer arbitration board.
          </p>
        ),
      },
    ],
  },
  de: {
    label: 'Impressum',
    title: 'Impressum',
    intro:
      'Wer hinter MonDex steht, wie du uns erreichst und was du über die Preise und Pokémon-Inhalte in der App und auf dieser Website wissen solltest. Dieses Impressum gilt für mondextcg.com, app.mondextcg.com und die MonDex-App.',
    detailsTitle: 'Betreiber',
    fields: {
      name: 'Name',
      address: 'Anschrift',
      email: 'E-Mail',
      phone: 'Telefon',
      register: 'Handelsregister / UID / USt-IdNr.',
      responsible: 'Verantwortlich für den Inhalt',
      appStore: 'App Store',
      appStoreSeller: `Im App Store wird MonDex unter dem Verkäufernamen ${operator.appStoreSeller} angeboten.`,
    },
    sections: [
      {
        id: 'prices',
        title: 'Preise',
        body: (
          <p>
            Kartenpreise in MonDex sind Schätzungen auf Grundlage von Marktdaten Dritter. Sie sind
            keine Anlageberatung und kein Angebot zum Kauf oder Verkauf.
          </p>
        ),
      },
      {
        id: 'trademarks',
        title: 'Pokémon und andere Marken',
        body: (
          <>
            <p>{trademark.de}</p>
            <p>
              Die Kartendaten stammen von <Out href="https://pokemontcg.io/">pokemontcg.io</Out>,{' '}
              <Out href="https://tcgdex.dev/">TCGdex</Out> und TCGplayer. Die Preise stammen von
              TCGplayer, eBay und Cardmarket.
            </p>
          </>
        ),
      },
      {
        id: 'links',
        title: 'Links zu anderen Websites',
        body: (
          <p>
            Externe Links führen zu Websites anderer Betreiber. Dort gelten deren eigene
            Datenschutzinformationen und Bedingungen. Bitte gib uns Bescheid, wenn du einen defekten
            oder problematischen Link findest.
          </p>
        ),
      },
      {
        id: 'copyright',
        title: 'Urheberrecht',
        body: (
          <p>
            Texte und Gestaltung dieser Website: © <Fill>{COPYRIGHT_YEAR}</Fill>{' '}
            <Fill>{operator.name}</Fill>. Kartenbilder und Illustrationen gehören ihren
            Rechteinhabern (siehe oben).
          </p>
        ),
      },
      {
        id: 'disputes',
        title: 'Streitbeilegung',
        body: (
          <p>
            Wir sind weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        ),
      },
    ],
  },
};

export default function LegalNoticePage() {
  const { locale } = useLanguage();
  const c = copy[locale];
  const { fields } = c;
  const rows: [ReactNode, ReactNode][] = [
    [fields.name, <Fill key="name">{operator.name}</Fill>],
    [fields.address, <Fill key="address">{operator.address}</Fill>],
    [fields.email, <Mail key="email" />],
    ...(operator.phone
      ? [
          [
            fields.phone,
            <a key="phone" href={`tel:${operator.phone.replace(/\s/g, '')}`}>
              {operator.phone}
            </a>,
          ] as [string, ReactNode],
        ]
      : []),
    ...(operator.register
      ? [[fields.register, <Fill key="register">{operator.register}</Fill>] as [string, ReactNode]]
      : []),
    [fields.responsible, <Fill key="responsible">{operator.responsible}</Fill>],
    [fields.appStore, fields.appStoreSeller],
  ];
  return (
    <>
      <InfoIntro label={c.label} title={c.title}>
        <p>{c.intro}</p>
      </InfoIntro>
      <section className="info-card" aria-labelledby="operator-title">
        <h2 id="operator-title">{c.detailsTitle}</h2>
        <Rows items={rows} />
      </section>
      <InfoSections sections={c.sections} />
    </>
  );
}
