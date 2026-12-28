// Guide: which card is it? Set, number and rarity.
import type { FeatureCopy } from '../feature-content';
import type { Locale } from '../guides';

export const identify: Record<Locale, FeatureCopy> = {
  en: {
    meta: {
      title: 'Identify a Pokémon Card: Set, Number, Rarity | MonDex',
      description:
        'Which Pokémon card is this? Read the collector number, set symbol or set code and rarity symbol, and tell reprints and printings apart.',
    },
    label: 'Identify a Pokémon card',
    title: 'Which Pokémon card is it? Find the set, number and rarity.',
    intro:
      'Look at the bottom edge of the card. The collector number, such as 4/102, together with the set symbol or set code tells you exactly which card you have; the name alone does not. The small symbol next to them shows how rare it is.',
    demo: 'See the scanner',
    anchor: 'scanner',
    sections: [
      {
        title: 'Read the collector number',
        paragraphs: [
          'The first number is the card’s place in the set, the second the size of the printed set. A few kinds of numbers look different:',
        ],
        steps: [
          'A number above the total, such as 199/165, is a secret rare: a card beyond the printed set.',
          'Letters in front, such as TG12/TG30 or GG44/GG70, belong to a special subset inside an expansion.',
          'Promo cards often have no total, only a code and a number, and a black star marked PROMO.',
        ],
      },
      {
        title: 'Find the set symbol or set code',
        paragraphs: [
          'Each expansion has its own mark. Where to find it depends on the card’s age:',
        ],
        steps: [
          'Older cards carry a small picture symbol, on the right below the artwork or in the bottom right corner.',
          'Later cards have the symbol in the bottom left, next to the number.',
          'Since the Scarlet & Violet series (2023), a short code such as MEW (the 151 set) stands at the bottom left, with the card’s language.',
          'No symbol at all on an old card usually means it is from the first English set, the Base Set.',
          'Japanese cards have their own short codes, such as SV2a.',
        ],
      },
      {
        title: 'Read the rarity symbol',
        paragraphs: [
          'The classic symbols are a circle, a diamond and a star. Since Scarlet & Violet, English cards also use groups of stars in different colours:',
        ],
        steps: [
          'Circle: Common.',
          'Diamond: Uncommon.',
          'One black star: Rare.',
          'Two black stars: Double Rare.',
          'Two silver stars: Ultra Rare.',
          'One gold star: Illustration Rare.',
          'Two gold stars: Special Illustration Rare.',
          'Three gold stars: Hyper Rare.',
        ],
      },
      {
        title: 'Narrow down the age',
        paragraphs: [
          'The copyright line at the very bottom helps. Cards that name Wizards come from the first years of the trading card game, roughly 1999 to 2003.',
          'Newer cards also show a single letter in a small box, the regulation mark. It says in which tournaments a card may still be played. It does not name the set.',
        ],
      },
      {
        title: 'Watch out for reprints',
        paragraphs: [
          'The same artwork can appear in more than one set, sometimes even with the old number. The 2021 Celebrations Classic Collection, for example, reprinted famous cards such as the Base Set Charizard, marked with a 25th anniversary stamp. Always check the set mark and any stamp, not only the picture.',
        ],
      },
      {
        title: 'Check the printing',
        paragraphs: [
          'One number can exist in several printings with different prices: Normal, Holo (shiny artwork) and Reverse Holo (shiny everywhere except the artwork). Some old cards also exist as 1st Edition, with a small stamp.',
        ],
      },
      {
        title: 'Let the app look it up',
        paragraphs: [
          'MonDex recognises English and Japanese cards from a scan and shows the set, number and rarity. Without scanning, the free search finds a card by set and number, for example “151 199” or “MEW 199”, or by name and number.',
          'Recognition is not perfect: lookalike reprints may leave you to choose, and printings that share their artwork are worth checking yourself. MonDex does not check whether a card is genuine.',
        ],
      },
    ],
    faq: [
      [
        'What do the two numbers at the bottom mean?',
        'The first is the card’s number in the set, the second the size of the printed set. If the first is higher, it is a secret rare.',
      ],
      [
        'My card has no set symbol. Which set is it?',
        'An old English card with no symbol is usually from the Base Set. Modern cards use a short set code instead of a picture.',
      ],
      [
        'Is a card with a black star a promo?',
        'Only if the star is marked PROMO. A plain black star is the rarity symbol for Rare.',
      ],
      [
        'Does the rarity tell me what the card is worth?',
        'Not on its own. The set, printing, condition and demand matter as much.',
      ],
      [
        'Can a German card be identified the same way?',
        'Yes. Number, set mark and rarity symbol work the same way; only the text is German.',
      ],
    ],
  },
  de: {
    meta: {
      title: 'Pokémon-Karte bestimmen: Set, Nummer, Seltenheit | MonDex',
      description:
        'Welche Pokémon-Karte ist das? So liest du Kartennummer, Set-Symbol oder Set-Kürzel und Seltenheit und unterscheidest Neuauflagen und Varianten.',
    },
    label: 'Pokémon-Karte bestimmen',
    title: 'Welche Pokémon-Karte ist das? So findest du Set, Nummer und Seltenheit.',
    intro:
      'Schau auf den unteren Rand der Karte. Die Kartennummer, zum Beispiel 4/102, und das Set-Symbol oder Set-Kürzel sagen dir genau, welche Karte du hast; der Name allein reicht nicht. Das kleine Zeichen daneben zeigt, wie selten sie ist.',
    demo: 'Den Scanner ansehen',
    anchor: 'scanner',
    sections: [
      {
        title: 'Die Kartennummer lesen',
        paragraphs: [
          'Die erste Zahl ist der Platz der Karte im Set, die zweite die Größe des gedruckten Sets. Manche Nummern sehen anders aus:',
        ],
        steps: [
          'Eine Nummer über der Gesamtzahl, etwa 199/165, ist eine Secret Rare: eine Karte über das gedruckte Set hinaus.',
          'Buchstaben davor, etwa TG12/TG30 oder GG44/GG70, gehören zu einem Unterset innerhalb einer Erweiterung.',
          'Promokarten haben oft keine Gesamtzahl, sondern nur ein Kürzel mit Nummer und einen schwarzen Stern mit der Aufschrift PROMO.',
        ],
      },
      {
        title: 'Set-Symbol oder Set-Kürzel finden',
        paragraphs: ['Jede Erweiterung hat ihr eigenes Zeichen. Wo es steht, hängt vom Alter ab:'],
        steps: [
          'Ältere Karten haben ein kleines Bildsymbol, rechts unter der Illustration oder in der rechten unteren Ecke.',
          'Spätere Karten tragen das Symbol links unten neben der Nummer.',
          'Seit der Serie Karmesin & Purpur (2023) steht links unten ein kurzes Kürzel wie MEW (das Set 151), zusammen mit der Sprache der Karte.',
          'Hat eine alte Karte gar kein Symbol, stammt sie meist aus dem ersten Set, dem Basis-Set.',
          'Japanische Karten haben eigene kurze Codes wie SV2a.',
        ],
      },
      {
        title: 'Das Seltenheitssymbol lesen',
        paragraphs: [
          'Die klassischen Zeichen sind Kreis, Raute und Stern. Seit Karmesin & Purpur gibt es zusätzlich Gruppen von Sternen in verschiedenen Farben:',
        ],
        steps: [
          'Kreis: Common.',
          'Raute: Uncommon.',
          'Ein schwarzer Stern: Rare.',
          'Zwei schwarze Sterne: Double Rare.',
          'Zwei silberne Sterne: Ultra Rare.',
          'Ein goldener Stern: Illustration Rare.',
          'Zwei goldene Sterne: Special Illustration Rare.',
          'Drei goldene Sterne: Hyper Rare.',
        ],
      },
      {
        title: 'Das Alter eingrenzen',
        paragraphs: [
          'Die Copyright-Zeile ganz unten hilft. Steht dort Wizards, stammt die Karte aus den ersten Jahren des Sammelkartenspiels, etwa 1999 bis 2003.',
          'Neuere Karten haben außerdem einen einzelnen Buchstaben in einem Kästchen, das Regulationszeichen. Es sagt, in welchen Turnieren eine Karte noch gespielt werden darf, nicht aus welchem Set sie kommt.',
        ],
      },
      {
        title: 'Auf Neuauflagen achten',
        paragraphs: [
          'Dieselbe Illustration kann in mehreren Sets vorkommen, manchmal sogar mit der alten Nummer. Die Classic Collection der Jubiläumsreihe Celebrations (2021) hat zum Beispiel bekannte Karten wie das Glurak aus dem Basis-Set neu aufgelegt, erkennbar am Stempel zum 25. Jubiläum. Prüfe also immer Set-Zeichen und Stempel, nicht nur das Bild.',
        ],
      },
      {
        title: 'Die Druckvariante prüfen',
        paragraphs: [
          'Eine Nummer kann es in mehreren Varianten mit unterschiedlichem Preis geben: Normal, Holo (glänzende Illustration) und Reverse Holo (alles glänzt außer der Illustration). Manche alten Karten gibt es auch als 1. Edition mit kleinem Stempel.',
        ],
      },
      {
        title: 'Die App nachschlagen lassen',
        paragraphs: [
          'MonDex erkennt englische und japanische Karten beim Scannen und zeigt Set, Nummer und Seltenheit; deutsche Karten erkennt es an der Illustration. Ohne Scannen findet die kostenlose Suche eine Karte über Set und Nummer, etwa „151 199“ oder „MEW 199“, oder über Name und Nummer.',
          'Die Erkennung ist nicht unfehlbar: Bei ähnlichen Neuauflagen musst du manchmal selbst wählen, und Varianten mit gleicher Illustration solltest du prüfen. Ob eine Karte echt ist, prüft MonDex nicht.',
        ],
      },
    ],
    faq: [
      [
        'Was bedeuten die zwei Zahlen unten auf der Karte?',
        'Die erste ist die Nummer der Karte im Set, die zweite die Größe des gedruckten Sets. Ist die erste höher, ist es eine Secret Rare.',
      ],
      [
        'Meine Karte hat kein Set-Symbol. Aus welchem Set ist sie?',
        'Eine alte Karte ohne Symbol stammt meist aus dem Basis-Set. Moderne Karten haben statt eines Bildes ein kurzes Set-Kürzel.',
      ],
      [
        'Ist eine Karte mit schwarzem Stern eine Promo?',
        'Nur wenn auf dem Stern PROMO steht. Ein einfacher schwarzer Stern ist das Seltenheitszeichen für Rare.',
      ],
      [
        'Sagt die Seltenheit, was die Karte wert ist?',
        'Allein nicht. Set, Variante, Zustand und Nachfrage zählen genauso.',
      ],
      [
        'Wie bestimme ich eine deutsche Karte?',
        'Genauso: Nummer, Set-Zeichen und Seltenheitssymbol funktionieren gleich, nur der Text ist deutsch.',
      ],
    ],
  },
};
