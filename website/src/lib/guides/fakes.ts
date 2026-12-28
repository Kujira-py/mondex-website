// Guide: spotting fake Pokémon cards. MonDex does not check authenticity;
// the page says so.
import type { FeatureCopy } from '../feature-content';
import type { Locale } from '../guides';

export const fakes: Record<Locale, FeatureCopy> = {
  en: {
    meta: {
      title: 'How to Spot Fake Pokémon Cards: What to Check | MonDex',
      description:
        'Spot fake Pokémon cards: compare with a genuine one, check the back, text, holo, texture and edge, verify graded slabs and be wary of bargains.',
    },
    label: 'Spot fake Pokémon cards',
    title: 'How to spot fake Pokémon cards.',
    intro:
      'Compare the card side by side with one you know is genuine, ideally from the same series. Look at the back, the text, the shine and texture, and the edge. No single test is proof; with a valuable card, have a specialist or grading company look at it.',
    demo: 'See the scanner',
    anchor: 'scanner',
    sections: [
      {
        title: 'Start with the source and the price',
        paragraphs: [
          'Most fakes can be avoided before you buy. Buy sealed products from established shops, look at a seller’s feedback and ask for clear photos of front and back. A price far below what the card or pack usually sells for is a strong warning.',
        ],
      },
      {
        title: 'Check the text and layout',
        paragraphs: ['Read the card slowly and compare it with the genuine one:'],
        steps: [
          '“Pokemon” without the accent, spelling mistakes or odd spacing.',
          'A different font, or numbers and symbols in the wrong place.',
          'Energy symbols that are too large or off-centre in their circle.',
          'HP, attacks or evolution stage that do not match the original card.',
          'A set number or set mark that does not fit the set.',
        ],
      },
      {
        title: 'Check colour, holo and texture',
        paragraphs: ['Fakes often give themselves away in the print:'],
        steps: [
          'Washed-out, too dark or blurry colours.',
          'Soft, fuzzy lines in the black text and set symbols, clearest under a magnifying glass.',
          'A shine that covers the whole card or has a different pattern from the genuine card.',
          'A full-art card that feels completely smooth although the genuine one has a raised texture.',
        ],
      },
      {
        title: 'Check the back and the edge',
        paragraphs: [
          'Put the backs next to each other. A paler or different blue, a distorted Poké Ball or blurry printing are warning signs. Japanese cards have a different back design from English and German ones, so compare like with like.',
          'Genuine cards are built in layers with a dark core, visible on the edge with a magnifying glass. A card that lets much more light through than a genuine one, or is clearly thicker, is suspicious. The light test alone is not reliable, and do not tear or bend a card to test it.',
        ],
      },
      {
        title: 'Check graded cards and sealed products',
        paragraphs: [
          'For a card in a grading case, enter the certification number on the grading company’s website and compare card, grade and, where shown, the picture. A matching number is not proof on its own, because real numbers are sometimes copied onto fake labels. Check the label and case for tampering too.',
          'For packs and boxes, look for poor seals, loose or unusual wrapping, a wrong or missing copyright line and packaging that does not match the set.',
        ],
      },
      {
        title: 'What to do if you are unsure',
        paragraphs: [
          'Show the card to a card shop or experienced collectors, or send a valuable one to a grading company. Do not confuse a printing error with a fake: genuine cards can be off-centre or have ink spots. If you bought a fake, contact the seller and use the platform’s or payment service’s buyer protection, and keep your photos.',
        ],
      },
      {
        title: 'What an app can and cannot do',
        paragraphs: [
          'MonDex does not detect fakes or check authenticity. It recognises a card mainly by its artwork, so a good copy of a real card can be recognised as that card. What it can do is show you which set and number a card claims to be, and what the genuine card sells for.',
        ],
      },
    ],
    faq: [
      [
        'Is the light test enough?',
        'No. It can point to a fake, but results depend on the light and some fakes pass. Use it together with other checks.',
      ],
      [
        'Is a card without a holo shine automatically fake?',
        'No. Many genuine cards are not shiny. Compare it with the genuine version of the same card.',
      ],
      [
        'Can a graded card be fake?',
        'Yes. Cases and labels are imitated. Check the certification number and the case.',
      ],
      [
        'Are very cheap lots on the internet safe?',
        'Be careful. A price far below normal is a warning sign, especially for large lots full of rare-looking cards.',
      ],
      [
        'Does the MonDex scanner tell me if a card is real?',
        'No. MonDex does not check authenticity.',
      ],
    ],
  },
  de: {
    meta: {
      title: 'Gefälschte Pokémon-Karten erkennen: echt oder Fake? | MonDex',
      description:
        'Pokémon-Fälschungen erkennen: mit einer echten Karte vergleichen, Rückseite, Schrift, Holo, Oberfläche und Kante prüfen, Grading-Cases kontrollieren.',
    },
    label: 'Gefälschte Karten erkennen',
    title: 'Gefälschte Pokémon-Karten erkennen: echt oder Fake?',
    intro:
      'Leg die Karte neben eine, von der du sicher weißt, dass sie echt ist, am besten aus derselben Serie. Prüfe Rückseite, Schrift, Glanz und Oberfläche und die Kante. Kein einzelner Test beweist etwas; bei wertvollen Karten sollte ein Fachhändler oder eine Grading-Firma draufschauen.',
    demo: 'Den Scanner ansehen',
    anchor: 'scanner',
    sections: [
      {
        title: 'Herkunft und Preis zuerst',
        paragraphs: [
          'Die meisten Fälschungen lassen sich schon beim Kauf vermeiden. Kauf versiegelte Ware in etablierten Läden, sieh dir die Bewertungen des Verkäufers an und frag nach klaren Fotos von vorne und hinten. Ein Preis weit unter dem üblichen ist ein deutliches Warnzeichen.',
        ],
      },
      {
        title: 'Schrift und Aufbau prüfen',
        paragraphs: ['Lies die Karte in Ruhe und vergleiche sie mit der echten:'],
        steps: [
          '„Pokemon“ ohne Akzent, Rechtschreibfehler oder seltsame Abstände.',
          'Eine andere Schriftart oder Zahlen und Symbole an falscher Stelle.',
          'Energiesymbole, die zu groß sind oder schief im Kreis sitzen.',
          'KP, Attacken oder Entwicklungsstufe, die nicht zur Originalkarte passen.',
          'Eine Nummer oder ein Set-Zeichen, das nicht zum Set passt.',
        ],
      },
      {
        title: 'Farbe, Holo und Oberfläche prüfen',
        paragraphs: ['Oft verrät sich eine Fälschung im Druck:'],
        steps: [
          'Verwaschene, zu dunkle oder unscharfe Farben.',
          'Weiche, unscharfe Linien bei schwarzer Schrift und Set-Symbolen, am besten mit der Lupe zu sehen.',
          'Ein Glanz, der über die ganze Karte läuft oder ein anderes Muster hat als bei der echten.',
          'Eine Full-Art-Karte, die völlig glatt ist, obwohl die echte eine fühlbare Struktur hat.',
        ],
      },
      {
        title: 'Rückseite und Kante prüfen',
        paragraphs: [
          'Leg die Rückseiten nebeneinander. Ein blasseres oder anderes Blau, ein verzogener Pokéball oder ein unscharfer Druck sind Warnzeichen. Japanische Karten haben eine andere Rückseite als englische und deutsche, vergleiche also Gleiches mit Gleichem.',
          'Echte Karten sind aus Schichten mit dunklem Kern aufgebaut, den man mit der Lupe an der Kante sieht. Lässt eine Karte deutlich mehr Licht durch als eine echte oder ist sie spürbar dicker, ist das verdächtig. Der Lichttest allein ist aber nicht zuverlässig, und zerreiß oder knick keine Karte zum Testen.',
        ],
      },
      {
        title: 'Gegradete Karten und versiegelte Ware',
        paragraphs: [
          'Bei einer Karte im Grading-Case gibst du die Zertifikatsnummer auf der Website der Grading-Firma ein und vergleichst Karte, Note und, wo vorhanden, das Foto. Eine passende Nummer allein beweist nichts, denn echte Nummern werden teils auf gefälschte Labels gedruckt. Prüfe auch Label und Case auf Spuren von Manipulation.',
          'Bei Boostern und Boxen achte auf schlechte Verschweißungen, ungewöhnliche Folie, eine falsche oder fehlende Copyright-Zeile und eine Verpackung, die nicht zum Set passt.',
        ],
      },
      {
        title: 'Wenn du unsicher bist',
        paragraphs: [
          'Lass die Karte in einem Kartenladen oder von erfahrenen Sammlern ansehen, oder schick eine wertvolle an eine Grading-Firma. Verwechsle Druckfehler nicht mit Fälschungen: Auch echte Karten können schief zentriert sein oder Farbflecken haben. Hast du eine Fälschung gekauft, wende dich an den Verkäufer, nutze den Käuferschutz der Plattform oder des Zahlungsdienstes und heb deine Fotos auf.',
        ],
      },
      {
        title: 'Was eine App kann und was nicht',
        paragraphs: [
          'MonDex erkennt keine Fälschungen und prüft keine Echtheit. Die App erkennt Karten vor allem an der Illustration, eine gute Kopie einer echten Karte kann also als diese Karte erkannt werden. Was sie zeigen kann: welches Set und welche Nummer eine Karte vorgibt zu sein und wofür die echte verkauft wird.',
        ],
      },
    ],
    faq: [
      [
        'Reicht der Lichttest?',
        'Nein. Er kann auf eine Fälschung hinweisen, hängt aber vom Licht ab, und manche Fälschungen bestehen ihn. Nimm ihn nur zusammen mit anderen Prüfungen.',
      ],
      [
        'Ist eine Karte ohne Glanz automatisch falsch?',
        'Nein. Viele echte Karten glänzen nicht. Vergleiche mit der echten Ausgabe derselben Karte.',
      ],
      [
        'Kann auch eine gegradete Karte gefälscht sein?',
        'Ja. Cases und Labels werden nachgemacht. Prüfe die Zertifikatsnummer und das Case.',
      ],
      [
        'Sind sehr günstige Kartenpakete aus dem Internet sicher?',
        'Vorsicht. Ein Preis weit unter dem üblichen ist ein Warnzeichen, besonders bei großen Paketen voller scheinbar seltener Karten.',
      ],
      [
        'Sagt mir der Scanner von MonDex, ob eine Karte echt ist?',
        'Nein. MonDex prüft die Echtheit nicht.',
      ],
    ],
  },
};
