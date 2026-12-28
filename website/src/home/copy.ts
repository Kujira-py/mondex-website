// Every word on the home page, English and German. Facts follow the app on
// main (28 Dec 2026); prices, counts and progress in the scenes are examples,
// and one card has one price everywhere on the page.
export const homeCopy = {
  en: {
    meta: {
      title: 'MonDex: Pokémon Card Scanner & Value App for iPhone',
      description:
        'Scan Pokémon cards with your iPhone: English, Japanese and cards in other languages. TCGplayer, Cardmarket and eBay prices, your Pokédex and every set. Free app.',
    },
    skip: 'Skip to content',
    nav: {
      scan: 'Scanner',
      dex: 'Pokédex',
      prices: 'Card value',
      plus: 'Plus',
      faq: 'FAQ',
      cta: 'Get the app',
    },
    hero: {
      kicker: 'Pokémon card scanner for iPhone',
      title: ['Scan your cards.', 'Complete your Pokédex.'],
      body: 'Hold a card up to your iPhone. MonDex recognises English, Japanese and German cards, shows what they’re worth and adds the Pokémon to your Pokédex.',
    },
    home: {
      title: 'Home',
      collection: 'Your collection',
      cards: 'cards',
      pokedex: 'Pokédex',
      dexCount: '10 / 1,025',
      edit: 'Edit Home',
      continueLabel: 'Continue collecting',
      path: 'Kanto Living Dex',
      togo: '142 Pokémon to go',
      viewDex: 'View Dex',
      recent: 'Recently Added',
      tabs: ['Home', 'Dex', 'Scan', 'Cards', 'Value'],
    },
    scan: {
      title: 'Hold the card up to your phone',
      body: 'MonDex recognises it by its artwork and adds it to your collection. You don’t press anything.',
      // Measured: card in view to recognised, median ~0.3 s on an iPhone 13
      // with English cards (card detector test, 1 Oct 2026). Say what was measured.
      speed: ['0.3', 's', 'from card in view to result. Typical on an iPhone 13.'],
      points: [
        ['Auto', 'Card after card, without pressing a button.'],
        ['Batch', 'Up to 100 cards. You check them before saving.'],
        ['Languages', 'English and Japanese cards, and German ones by their artwork.'],
        ['Offline', 'Even with no signal, at a card show for example.'],
      ],
      screen: {
        modes: ['Auto', 'Batch'],
        cards: [
          ['Charizard ex', '151 · 199/165', '$352'],
          ['Mew ex', '151 · 205/165', '$32'],
          ['Pikachu', '151 · 173/165', '$76'],
        ],
        total: ['Auto', '1 card · $352', '2 cards · $384', '3 cards · $460'],
      },
      control: ['Pause animation', 'Play animation'],
    },
    dex: {
      title: 'See which Pokémon you’re missing',
      body: 'All 1,025 have their place. Your first card of a Pokémon gives it its colour.',
      counter: 'of 1,025 discovered',
      moment: 'A new discovery',
      hint: 'Tap a silhouette to discover it.',
      names: {
        1: 'Bulbasaur',
        4: 'Charmander',
        7: 'Squirtle',
        25: 'Pikachu',
        54: 'Psyduck',
        94: 'Gengar',
        129: 'Magikarp',
        133: 'Eevee',
        143: 'Snorlax',
        149: 'Dragonite',
        150: 'Mewtwo',
        151: 'Mew',
        155: 'Cyndaquil',
        175: 'Togepi',
        197: 'Umbreon',
        249: 'Lugia',
        257: 'Blaziken',
        282: 'Gardevoir',
      } as Record<number, string>,
      undiscovered: 'Undiscovered',
    },
    prices: {
      title: 'What your cards are worth',
      body: 'The market price from TCGplayer, the price trend from Cardmarket in euros and the latest eBay sale with its grade.',
      note: 'Prices are for English and Japanese cards, Cardmarket for English ones. Cards in other languages show the English price as a guide.',
      example: 'Example prices',
      card: {
        name: 'Mew ex',
        number: '205/165',
        set: '151',
        track: 'Track price',
        rarity: 'Hyper Rare · Holo',
        manage: 'Manage copies',
        yours: ['Your collection', '1 copy'] as [string, string],
        boxes: [
          ['TCGplayer', '$32', 'Market price'],
          ['Cardmarket', '€27.86', 'Price trend'],
          ['eBay', '$56', 'PSA 9 · sold yesterday'],
          ['PSA 10', '$118', 'Sold 12 Dec'],
        ] as (readonly [string, string, string])[],
      },
      alerts: {
        title: 'Price alerts for the cards you’re waiting for',
        body: 'MonDex checks prices every day and notifies you when a card reaches your target.',
        push: ['Price alert: Charizard ex', 'Now $352 — above your $320 target.', 'now'],
        tracker: ['Charizard ex', 'Market value', '$352', 'Tracking', 'Target reached'],
      },
      hide: {
        title: 'Or hide every price',
        body: 'One switch, and it’s just your cards.',
        toggle: 'Show values',
        rows: [
          ['Charizard ex', '151 · 199/165', '$352', 'charizard'],
          ['Umbreon VMAX', 'Evolving Skies · 215/203', '$1,024', 'umbreon'],
          ['Pikachu', '151 · 173/165', '$76', 'pikachu'],
        ],
      },
    },
    catalogue: {
      title: 'From 1999’s Base Set to today',
      body: 'More than 20,000 English cards, plus Japanese sets and special printings like Poké Ball and Master Ball patterns.',
      sets: ['English', 'Japanese', 'sets'],
      control: ['Pause cards', 'Play cards'],
    },
    move: {
      title: 'Bring your collection with you',
      body: 'MonDex reads your exports and shows you every card before it’s saved.',
      formats: [
        ['Other collecting apps', 'CSV or ZIP'],
        ['Cardmarket and TCGplayer', 'CSV'],
        ['Your own spreadsheet', 'CSV'],
      ] as (readonly [string, string])[],
      twins: {
        title: 'English and Japanese, each its own card',
        body: 'Each with its own set, number and price.',
        cards: [
          ['English', '151', '199/165'],
          ['Japanese', 'Pokémon Card 151', '201/165'],
        ] as (readonly [string, string, string])[],
      },
      widgets: {
        title: 'On your Home Screen',
        body: 'Widgets with your collection, your next Pokédex goal and your newest cards.',
      },
    },
    plus: {
      title: 'Collecting is free',
      body: 'Scanning is free for 7 days, your Welcome Week. After that it’s part of MonDex Plus.',
      billingLabel: 'Billing',
      billing: ['Monthly', 'Yearly'],
      save: 'Save 37%',
      // The same three rows on both cards, so they can be compared line by line.
      free: {
        name: 'Free',
        price: '$0',
        per: 'no subscription',
        rows: [
          ['Scanning', '7 days', 'From your first scan. After that with Plus.'],
          ['Price alerts', '3', ''],
          ['Price history', '6 months', ''],
        ] as (readonly [string, string, string])[],
        more: 'Also included: adding cards by search, Pokédex, sets, lists, prices and exports.',
      },
      paid: {
        name: 'MonDex Plus',
        month: '$3.99',
        perMonth: '/ month',
        year: '$29.99',
        perYear: '/ year',
        yearNote: 'About $2.50/month',
        monthNote: 'Cancel anytime',
        rows: [
          ['Scanning', 'Unlimited', 'With Auto and Batch.'],
          ['Price alerts', '20', ''],
          ['Price history', 'up to 2 years', ''],
        ] as (readonly [string, string, string])[],
        more: 'Everything in Free, plus insights into your value, every automation and accent colour.',
      },
      week: 'Your Welcome Week starts with your first scan.',
      weekNote: 'No payment details, no renewal. Afterwards your collection stays as it is.',
      invite:
        'Invite a friend: if they use MonDex on 3 days and scan 20 different cards in their first 14 days, you both get 7 days of Plus. You’ll find your link at',
      days: ['Day 1', 'Day 7'],
    },
    faq: {
      title: 'Questions',
      items: [
        [
          'What does MonDex cost?',
          'Collecting is free: your Pokédex, sets, lists, prices and exports. Scanning is free for 7 days from your first scan. After that, scanning, more price alerts and deeper insights are part of MonDex Plus, for $3.99 a month or $29.99 a year.',
        ],
        [
          'Which languages can my cards be in?',
          'English and Japanese cards are in the catalogue. Cards in other languages, such as German ones, are recognised by their artwork. Set your card language once in the scanner and every card is saved in that language. The app itself is in English and German.',
        ],
        [
          'Where do the prices come from?',
          'TCGplayer market prices, updated daily, the latest eBay sales with their grade and, for English cards, Cardmarket prices in euros. A German card shows the price of the English one as a guide.',
        ],
        [
          'Which cards does it know?',
          'English sets from the 1999 Base Set to today, Japanese sets and special printings like Poké Ball and Master Ball patterns. A few old Japanese special products are still incomplete. Other card games aren’t included.',
        ],
        [
          'Can I scan without a connection?',
          'Yes. MonDex downloads an offline pack while you’re online, recognises cards without a connection and syncs them when you’re back.',
        ],
        [
          'Can I bring my existing collection?',
          'Yes. Import an export from another app, a MonDex backup or your own spreadsheet as CSV. You see every card first, and nothing is guessed.',
        ],
        [
          'What happens to my photos and data?',
          'MonDex recognises cards on your iPhone first. If it isn’t sure, it sends a crop of the card to our server, which doesn’t store it. Your collection is kept with your account. You can export or delete it at any time.',
        ],
        [
          'Which phones does MonDex run on?',
          'iPhones with iOS 15.1 or later. An Android version is in the works.',
        ],
      ] as (readonly string[])[],
    },
    final: {
      title: 'Which card will you scan first?',
      body: 'Your collection stays yours: you can export it at any time.',
    },
    store: {
      note: [
        'Free to download. Scan free for 7 days, then with MonDex Plus for $3.99 a month or $29.99 a year.',
        'iPhone with iOS 15.1 or later',
      ],
      qr: 'Scan with your iPhone',
      qrAlt: 'QR code: MonDex on the App Store',
    },
    footer: {
      tagline: 'Your Pokémon collection. With MonDex.',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms of use',
      imprint: 'Legal notice',
      note: 'Screens show MonDex on iPhone. Prices and progress on this page are examples.',
      legal:
        'MonDex is an independent app. It is not affiliated with, endorsed or approved by Nintendo, Creatures Inc., GAME FREAK inc. or The Pokémon Company. Pokémon, Pokédex and Pokémon character names are trademarks of their owners; card images and illustrations are protected by copyright and belong to their rights holders. eBay, PSA, Cardmarket and TCGplayer are trademarks of their owners, with whom MonDex is not affiliated either. Apple, the Apple logo and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc.',
    },
  },
  de: {
    meta: {
      title: 'MonDex: Pokémon-Karten-Scanner & Wert-App fürs iPhone',
      description:
        'Pokémon-Karten mit dem iPhone scannen: deutsche, englische und japanische. Preise von Cardmarket, TCGplayer und eBay, dein Pokédex und alle Sets. App kostenlos.',
    },
    skip: 'Zum Inhalt',
    nav: {
      scan: 'Scanner',
      dex: 'Pokédex',
      prices: 'Kartenwert',
      plus: 'Plus',
      faq: 'Fragen',
      cta: 'App laden',
    },
    hero: {
      kicker: 'Pokémon-Karten-Scanner fürs iPhone',
      title: ['Scanne deine Karten.', 'Vervollständige deinen Pokédex.'],
      body: 'Halte eine Karte vors iPhone. MonDex erkennt deutsche, englische und japanische Karten, zeigt ihren Wert und trägt das Pokémon in deinen Pokédex ein.',
    },
    home: {
      title: 'Start',
      collection: 'Deine Sammlung',
      cards: 'Karten',
      pokedex: 'Pokédex',
      dexCount: '10 / 1.025',
      edit: 'Startseite bearbeiten',
      continueLabel: 'Weitersammeln',
      path: 'Kanto-Living-Dex',
      togo: 'Noch 142 Pokémon',
      viewDex: 'Zum Dex',
      recent: 'Zuletzt hinzugefügt',
      tabs: ['Start', 'Dex', 'Scannen', 'Karten', 'Wert'],
    },
    scan: {
      title: 'Halte die Karte vors Handy',
      body: 'MonDex erkennt sie am Bild und legt sie in deine Sammlung. Du drückst nichts.',
      speed: ['0,3', 's', 'von der Karte im Bild bis zum Treffer. Typisch auf einem iPhone 13.'],
      points: [
        ['Auto', 'Karte für Karte, ohne einen Knopf zu drücken.'],
        ['Stapel', 'Bis zu 100 Karten. Du prüfst sie vor dem Speichern.'],
        ['Sprachen', 'Deutsche, englische und japanische Karten.'],
        ['Offline', 'Auch ohne Empfang, zum Beispiel auf der Kartenbörse.'],
      ],
      screen: {
        modes: ['Auto', 'Stapel'],
        cards: [
          ['Glurak-ex', '151 · 199/165', '325 €'],
          ['Mew-ex', '151 · 205/165', '30 €'],
          ['Pikachu', '151 · 173/165', '70 €'],
        ],
        total: ['Auto', '1 Karte · 325 €', '2 Karten · 355 €', '3 Karten · 425 €'],
      },
      control: ['Bewegung anhalten', 'Bewegung abspielen'],
    },
    dex: {
      title: 'Sieh, welche Pokémon dir noch fehlen',
      body: 'Alle 1.025 haben ihren Platz. Mit deiner ersten Karte bekommt ein Pokémon Farbe.',
      counter: 'von 1.025 entdeckt',
      moment: 'Eine neue Entdeckung',
      hint: 'Tippe auf eine Silhouette, um sie zu entdecken.',
      names: {
        1: 'Bisasam',
        4: 'Glumanda',
        7: 'Schiggy',
        25: 'Pikachu',
        54: 'Enton',
        94: 'Gengar',
        129: 'Karpador',
        133: 'Evoli',
        143: 'Relaxo',
        149: 'Dragoran',
        150: 'Mewtu',
        151: 'Mew',
        155: 'Feurigel',
        175: 'Togepi',
        197: 'Nachtara',
        249: 'Lugia',
        257: 'Lohgock',
        282: 'Guardevoir',
      } as Record<number, string>,
      undiscovered: 'Unentdeckt',
    },
    prices: {
      title: 'Was deine Karten wert sind',
      body: 'Der Preistrend von Cardmarket in Euro, der Marktpreis von TCGplayer und der neueste eBay-Verkauf mit seiner Note.',
      note: 'Preise gibt es für englische und japanische Karten, von Cardmarket für englische. Für deutsche Exemplare siehst du den Preis der englischen Ausgabe als Richtwert.',
      example: 'Beispielpreise',
      card: {
        name: 'Mew-ex',
        number: '205/165',
        set: '151',
        track: 'Preis verfolgen',
        rarity: 'Hyper Rare · Holo',
        manage: 'Exemplare verwalten',
        yours: ['Deine Sammlung', '1 Exemplar'] as [string, string],
        boxes: [
          ['TCGplayer', '30 €', 'Marktpreis'],
          ['Cardmarket', '27,86 €', 'Preistrend'],
          ['eBay', '52 €', 'PSA 9 · gestern verkauft'],
          ['PSA 10', '109 €', 'Verkauft am 12. Dez.'],
        ] as (readonly [string, string, string])[],
      },
      alerts: {
        title: 'Preisalarm für Karten, auf die du wartest',
        body: 'MonDex prüft die Preise jeden Tag und schickt dir eine Mitteilung, wenn eine Karte dein Ziel erreicht.',
        push: ['Preisalarm: Glurak-ex', 'Jetzt 325 € – über deinem Ziel von 300 €.', 'jetzt'],
        tracker: ['Glurak-ex', 'Marktwert', '325 €', 'Wird verfolgt', 'Ziel erreicht'],
      },
      hide: {
        title: 'Oder blende alle Preise aus',
        body: 'Ein Schalter, und du siehst nur noch deine Karten.',
        toggle: 'Werte zeigen',
        rows: [
          ['Glurak-ex', '151 · 199/165', '325 €', 'charizard'],
          ['Nachtara VMAX', 'Drachenwandel · 215/203', '945 €', 'umbreon'],
          ['Pikachu', '151 · 173/165', '70 €', 'pikachu'],
        ],
      },
    },
    catalogue: {
      title: 'Vom Grundset 1999 bis heute',
      body: 'Über 20.000 englische Karten, dazu japanische Sets und Sonderdrucke wie Poké-Ball- und Master-Ball-Muster.',
      sets: ['Englisch', 'Japanisch', 'Sets'],
      control: ['Karten anhalten', 'Karten abspielen'],
    },
    move: {
      title: 'Deine Sammlung zieht mit um',
      body: 'MonDex liest deine Exporte ein und zeigt dir jede Karte, bevor sie gespeichert wird.',
      formats: [
        ['Andere Sammel-Apps', 'CSV oder ZIP'],
        ['Cardmarket und TCGplayer', 'CSV'],
        ['Deine eigene Tabelle', 'CSV'],
      ] as (readonly [string, string])[],
      twins: {
        title: 'Englisch und Japanisch, jede eine eigene Karte',
        body: 'Jede mit eigenem Set, eigener Nummer und eigenem Preis.',
        cards: [
          ['Englisch', '151', '199/165'],
          ['Japanisch', 'Pokémon Card 151', '201/165'],
        ] as (readonly [string, string, string])[],
      },
      widgets: {
        title: 'Auf deinem Home-Bildschirm',
        body: 'Widgets mit deiner Sammlung, deinem nächsten Pokédex-Ziel und deinen neuesten Karten.',
      },
    },
    plus: {
      title: 'Sammeln ist kostenlos',
      body: 'Scannen ist 7 Tage gratis, das ist deine Welcome Week. Danach gehört es zu MonDex Plus.',
      billingLabel: 'Abrechnung',
      billing: ['Monatlich', 'Jährlich'],
      save: 'Spare 37 %',
      free: {
        name: 'Kostenlos',
        price: '0 €',
        per: 'ohne Abo',
        rows: [
          ['Scannen', '7 Tage', 'Ab deinem ersten Scan. Danach mit Plus.'],
          ['Preisalarme', '3', ''],
          ['Preisverlauf', '6 Monate', ''],
        ] as (readonly [string, string, string])[],
        more: 'Außerdem dabei: Karten per Suche hinzufügen, Pokédex, Sets, Listen, Preise und Exporte.',
      },
      paid: {
        name: 'MonDex Plus',
        month: '3,99 €',
        perMonth: '/ Monat',
        year: '29,99 €',
        perYear: '/ Jahr',
        yearNote: 'Rund 2,50 €/Monat',
        monthNote: 'Jederzeit kündbar',
        rows: [
          ['Scannen', 'Ohne Grenze', 'Mit Auto und Stapel.'],
          ['Preisalarme', '20', ''],
          ['Preisverlauf', 'bis zu 2 Jahre', ''],
        ] as (readonly [string, string, string])[],
        more: 'Alles aus Kostenlos, dazu Einblicke in den Wert, alle Automationen und Akzentfarben.',
      },
      week: 'Deine Welcome Week startet mit deinem ersten Scan.',
      weekNote:
        'Keine Zahlungsdaten, keine Verlängerung. Danach bleibt deine Sammlung, wie sie ist.',
      invite:
        'Lade Freunde ein: Nutzt dein Freund MonDex in den ersten 14 Tagen an 3 Tagen und scannt 20 verschiedene Karten, bekommt ihr beide 7 Tage Plus. Deinen Link findest du auf',
      days: ['Tag 1', 'Tag 7'],
    },
    faq: {
      title: 'Fragen',
      items: [
        [
          'Was kostet MonDex?',
          'Sammeln ist kostenlos: Pokédex, Sets, Listen, Preise und Exporte. Scannen ist ab deinem ersten Scan 7 Tage gratis. Danach gehören Scannen, mehr Preisalarme und tiefere Einblicke zu MonDex Plus, für 3,99 € im Monat oder 29,99 € im Jahr.',
        ],
        [
          'Erkennt MonDex deutsche Karten?',
          'Ja, am Bild. Stell im Scanner einmal Deutsch als Kartensprache ein, dann wird jede Karte als deutsche gespeichert. Kartennamen erscheinen auf Deutsch, wo es einen deutschen Namen gibt. Die App gibt es auf Deutsch und Englisch.',
        ],
        [
          'Woher kommen die Preise?',
          'TCGplayer-Marktpreise, täglich aktualisiert, die neuesten eBay-Verkäufe mit ihrer Note und für englische Karten Cardmarket-Preise in Euro. Für eine deutsche Karte siehst du den Preis der englischen Ausgabe als Richtwert.',
        ],
        [
          'Welche Karten kennt MonDex?',
          'Englische Sets vom Grundset 1999 bis heute, japanische Sets und Sonderdrucke wie Poké-Ball- und Master-Ball-Muster. Bei einigen alten japanischen Sonderprodukten fehlen noch Karten. Andere Sammelkartenspiele sind nicht dabei.',
        ],
        [
          'Kann ich ohne Verbindung scannen?',
          'Ja. MonDex lädt ein Offline-Paket, solange du online bist, erkennt Karten ohne Verbindung und gleicht sie ab, sobald du wieder online bist.',
        ],
        [
          'Kann ich meine Sammlung mitnehmen?',
          'Ja. Importiere einen Export aus einer anderen App, ein MonDex-Backup oder deine eigene Tabelle als CSV. Du siehst jede Karte vorher, und nichts wird geraten.',
        ],
        [
          'Was passiert mit meinen Fotos und Daten?',
          'MonDex erkennt Karten zuerst auf deinem iPhone. Ist es nicht sicher, schickt es einen Ausschnitt mit der Karte an unseren Server, der ihn nicht speichert. Deine Sammlung liegt bei deinem Konto. Du kannst sie jederzeit exportieren oder löschen.',
        ],
        [
          'Auf welchen Handys läuft MonDex?',
          'Auf iPhones ab iOS 15.1. Eine Version für Android ist in Arbeit.',
        ],
      ] as (readonly string[])[],
    },
    final: {
      title: 'Welche Karte scannst du zuerst?',
      body: 'Deine Sammlung bleibt deine: Du kannst sie jederzeit exportieren.',
    },
    store: {
      note: [
        'Kostenlos laden. 7 Tage gratis scannen, danach mit MonDex Plus für 3,99 € im Monat oder 29,99 € im Jahr.',
        'iPhone ab iOS 15.1',
      ],
      qr: 'Mit dem iPhone scannen',
      qrAlt: 'QR-Code: MonDex im App Store',
    },
    footer: {
      tagline: 'Deine Pokémon-Sammlung. Mit MonDex.',
      contact: 'Kontakt',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      imprint: 'Impressum',
      note: 'Die Bildschirme zeigen MonDex auf dem iPhone. Preise und Fortschritte auf dieser Seite sind Beispiele.',
      legal:
        'MonDex ist eine unabhängige App. Sie steht in keiner Verbindung zu Nintendo, Creatures Inc., GAME FREAK inc. oder The Pokémon Company und wird von ihnen weder unterstützt noch genehmigt. Pokémon, Pokédex und die Namen der Pokémon sind Marken ihrer Inhaber; Kartenbilder und Illustrationen sind urheberrechtlich geschützt und gehören ihren Rechteinhabern. eBay, PSA, Cardmarket und TCGplayer sind Marken ihrer Inhaber, mit denen MonDex ebenfalls nicht verbunden ist. Apple, das Apple Logo und iPhone sind Marken der Apple Inc., eingetragen in den USA und anderen Ländern. App Store ist eine Dienstleistungsmarke der Apple Inc.',
    },
  },
};

export type HomeCopy = (typeof homeCopy)['en'];
