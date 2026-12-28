// Guide: 1st Edition, Shadowless and Unlimited.
import type { FeatureCopy } from '../feature-content';
import type { Locale } from '../guides';

export const editions: Record<Locale, FeatureCopy> = {
  en: {
    meta: {
      title: '1st Edition vs Shadowless vs Unlimited Cards | MonDex',
      description:
        'How to tell 1st Edition, Shadowless and Unlimited Pokémon cards apart: the stamp, the shadow beside the artwork, the copyright line and the sets.',
    },
    label: '1st Edition, Shadowless, Unlimited',
    title: '1st Edition, Shadowless or Unlimited? How to tell them apart.',
    intro:
      'A 1st Edition card has a small “Edition 1” stamp. An English Base Set card without the stamp and without a shadow beside the artwork is Shadowless; with a shadow it is Unlimited. Shadowless exists only in the English Base Set.',
    demo: 'See the prices',
    anchor: 'preise',
    sections: [
      {
        title: 'Three checks for an English Base Set card',
        paragraphs: ['Look at them in this order:'],
        steps: [
          'Stamp: is there an “Edition 1” stamp on the left, just below the artwork of a Pokémon card? Then it is 1st Edition.',
          'Shadow: no stamp, and no drop shadow along the right side of the artwork frame? Then it is Shadowless.',
          'Copyright line: Shadowless and 1st Edition read “1995, 96, 98, 99”, Unlimited drops the “99”.',
        ],
      },
      {
        title: 'Which sets have 1st Edition',
        paragraphs: ['In English, these sets were printed with a 1st Edition:'],
        steps: [
          'Base Set, Jungle and Fossil.',
          'Team Rocket.',
          'Gym Heroes and Gym Challenge.',
          'Neo Genesis, Neo Discovery, Neo Revelation and Neo Destiny.',
        ],
      },
      {
        title: 'Sets without it',
        paragraphs: [
          'Base Set 2 and Legendary Collection have no 1st Edition, and no English set after Neo Destiny used the stamp. A “1st Edition” card from one of them deserves a very close look.',
        ],
      },
      {
        title: 'What Shadowless means',
        paragraphs: [
          'The first English Base Set printings had no shadow next to the artwork and slightly thinner text for HP and attacks. English 1st Edition Base Set cards are shadowless (the exception is Machamp from the two-player starter set, which also exists with a shadow), but a shadowless card without the stamp is not 1st Edition.',
          'Trainer and Energy cards are harder to judge by the shadow, so use the copyright line. Jungle and Fossil have no Shadowless printing: there you only check for the stamp.',
        ],
      },
      {
        title: 'Unlimited and the 1999–2000 print',
        paragraphs: [
          'Unlimited is the large regular print run: a shadow, no stamp. A late Base Set run shows “1999-2000” in the copyright line. It is often called the fourth print or UK print and is best known from Britain.',
          'Base Set Pikachu also has an early version with red cheeks instead of yellow ones.',
        ],
      },
      {
        title: 'German and other languages',
        paragraphs: [
          'German cards had a 1st Edition with the stamp too. The shadowless look is English only: German, French, Italian and Spanish Base Set cards have the shadow, stamped or not. A German card sold as “Shadowless” is usually a mistake.',
        ],
      },
      {
        title: 'Value, fakes and MonDex',
        paragraphs: [
          'A stamp can be worth many times the Unlimited price, so it is also faked. A stamp in the wrong place, raised or glossy ink, or an English Base Set stamp on a card with a shadow are warning signs. Machamp is the exception: it exists with a stamp and a shadow. One exception to the “rare stamp” rule: Machamp with a 1st Edition stamp came in the two-player starter set, so it is far more common than other 1st Edition cards.',
          'MonDex keeps 1st Edition and Shadowless as separate printings, each with its own price where one is available. It cannot reliably tell a 1st Edition from an Unlimited copy in a photo, and it does not pick 1st Edition by itself. Choose the printing yourself.',
        ],
      },
    ],
    faq: [
      [
        'Where is the 1st Edition stamp?',
        'On Pokémon cards it sits on the left, just below the artwork. It is a small round mark with a 1 and the word Edition.',
      ],
      [
        'Is every Shadowless card a 1st Edition?',
        'No. 1st Edition cards of the English Base Set are shadowless (Machamp also exists with a shadow), but Shadowless cards without a stamp are a separate, later printing.',
      ],
      [
        'My card says 1999-2000. Is it a first print?',
        'No. It is a late printing of the Base Set, after the Unlimited run.',
      ],
      [
        'Are there Shadowless German cards?',
        'No. Only the English Base Set was printed without the shadow.',
      ],
      [
        'Can the scanner recognise a 1st Edition?',
        'MonDex recognises the card, but you should not rely on it for the edition. Look for the stamp and set the printing yourself.',
      ],
    ],
  },
  de: {
    meta: {
      title: '1. Edition, Shadowless oder Unlimited erkennen | MonDex',
      description:
        'So unterscheidest du 1. Edition, Shadowless und Unlimited bei alten Pokémon-Karten: Stempel, Schatten am Bild, Copyright-Zeile und betroffene Sets.',
    },
    label: '1. Edition, Shadowless, Unlimited',
    title: '1. Edition, Shadowless oder Unlimited: so erkennst du den Unterschied.',
    intro:
      'Eine Karte der 1. Edition hat einen kleinen Stempel „Edition 1“. Eine englische Basis-Set-Karte ohne Stempel und ohne Schatten neben dem Bild ist Shadowless, mit Schatten ist sie Unlimited. Shadowless gibt es nur beim englischen Basis-Set.',
    demo: 'Die Preise ansehen',
    anchor: 'preise',
    sections: [
      {
        title: 'Drei Prüfungen bei einer englischen Basis-Set-Karte',
        paragraphs: ['Geh in dieser Reihenfolge vor:'],
        steps: [
          'Stempel: Sitzt bei einer Pokémon-Karte links direkt unter dem Bild ein Stempel „Edition 1“? Dann ist es 1. Edition.',
          'Schatten: Kein Stempel und kein Schatten an der rechten Seite des Bildrahmens? Dann ist sie Shadowless.',
          'Copyright-Zeile: Shadowless und 1. Edition haben „1995, 96, 98, 99“, bei Unlimited fehlt die „99“.',
        ],
      },
      {
        title: 'Welche Sets eine 1. Edition haben',
        paragraphs: [
          'Auf Englisch wurden diese Sets mit einer 1. Edition gedruckt (englische Setnamen):',
        ],
        steps: [
          'Base Set, Jungle und Fossil.',
          'Team Rocket.',
          'Gym Heroes und Gym Challenge.',
          'Neo Genesis, Neo Discovery, Neo Revelation und Neo Destiny.',
        ],
      },
      {
        title: 'Sets ohne 1. Edition',
        paragraphs: [
          'Base Set 2 und Legendary Collection haben keine 1. Edition, und nach Neo Destiny trug kein englisches Set mehr den Stempel. Eine „1. Edition“ aus einem dieser Sets solltest du sehr genau prüfen.',
        ],
      },
      {
        title: 'Was Shadowless bedeutet',
        paragraphs: [
          'Die ersten englischen Drucke des Basis-Sets hatten keinen Schatten neben dem Bild und etwas dünnere Schrift bei HP und Attacken. Die englischen Basis-Set-Karten der 1. Edition sind auch shadowless (Ausnahme: Machomei aus dem Zwei-Spieler-Starterset gibt es auch mit Schatten), aber eine Karte ohne Schatten und ohne Stempel ist keine 1. Edition.',
          'Bei Trainer- und Energiekarten hilft der Schatten weniger, hier zählt die Copyright-Zeile. Jungle und Fossil haben keinen Shadowless-Druck: Dort prüfst du nur den Stempel.',
        ],
      },
      {
        title: 'Unlimited und der Druck von 1999–2000',
        paragraphs: [
          'Unlimited ist die große reguläre Auflage: mit Schatten, ohne Stempel. Ein später Basis-Set-Druck hat „1999-2000“ in der Copyright-Zeile. Er wird oft „4th Print“ oder UK-Druck genannt und ist vor allem aus Großbritannien bekannt.',
          'Vom Pikachu aus dem Basis-Set gibt es außerdem eine frühe Version mit roten statt gelben Wangen.',
        ],
      },
      {
        title: 'Deutsche Karten',
        paragraphs: [
          'Auch deutsche Karten gab es als 1. Edition mit Stempel. Ohne Schatten wurde aber nur auf Englisch gedruckt: Deutsche Basis-Set-Karten haben den Schatten, mit oder ohne Stempel. Wird eine deutsche Karte als „Shadowless“ angeboten, ist das meist ein Irrtum.',
        ],
      },
      {
        title: 'Wert, Fälschungen und MonDex',
        paragraphs: [
          'Der Stempel kann ein Vielfaches des Unlimited-Preises ausmachen, deshalb wird er auch gefälscht. Warnzeichen sind ein Stempel an der falschen Stelle, erhabene oder glänzende Farbe oder ein Stempel auf einer englischen Basis-Set-Karte mit Schatten. Machomei ist davon ausgenommen: Ihn gibt es mit Stempel und Schatten. Eine Ausnahme von „selten“: Machomei mit Stempel lag dem englischen Zwei-Spieler-Starterset bei und ist deshalb viel häufiger als andere Karten der 1. Edition.',
          'MonDex führt 1. Edition und Shadowless als eigene Varianten, mit eigenem Preis, wo es einen gibt. Am Foto kann es 1. Edition und Unlimited nicht sicher unterscheiden und wählt die 1. Edition auch nicht von sich aus. Stell die Variante selbst ein.',
        ],
      },
    ],
    faq: [
      [
        'Wo sitzt der Stempel der 1. Edition?',
        'Bei Pokémon-Karten links, direkt unter dem Bild. Er ist ein kleines rundes Zeichen mit einer 1 und dem Wort Edition.',
      ],
      [
        'Ist jede Shadowless-Karte eine 1. Edition?',
        'Nein. Die 1. Edition des englischen Basis-Sets ist shadowless (Machomei gibt es auch mit Schatten), Karten ohne Schatten und ohne Stempel sind aber ein eigener, späterer Druck.',
      ],
      [
        'Auf meiner Karte steht 1999-2000. Ist das ein früher Druck?',
        'Nein. Das ist ein später Druck des Basis-Sets, nach der Unlimited-Auflage.',
      ],
      [
        'Gibt es deutsche Shadowless-Karten?',
        'Nein. Ohne Schatten wurde nur das englische Basis-Set gedruckt.',
      ],
      [
        'Erkennt der Scanner eine 1. Edition?',
        'MonDex erkennt die Karte, bei der Edition solltest du dich aber nicht darauf verlassen. Schau nach dem Stempel und stell die Variante selbst ein.',
      ],
    ],
  },
};
