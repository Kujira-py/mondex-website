export const contactEmail = 'contact@mondextcg.com';
export const mailto = (subject?: string) =>
  `mailto:${contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

export const siteContent = {
  en: {
    footer: {
      explore: 'Explore',
      learn: 'Learn more',
      support: 'Here to help',
      links: ['Scanner', 'Pokédex', 'Prices', 'MonDex Plus'],
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms of use',
      legal: 'Legal notice',
      faq: 'Questions & answers',
      download: 'Download for iPhone',
      copyright: '© 2026 MonDex',
    },
  },
  de: {
    footer: {
      explore: 'Entdecken',
      learn: 'Mehr erfahren',
      support: 'Wir helfen dir',
      links: ['Scanner', 'Pokédex', 'Preise', 'MonDex Plus'],
      contact: 'Kontakt',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      legal: 'Impressum',
      faq: 'Fragen & Antworten',
      download: 'Fürs iPhone laden',
      copyright: '© 2026 MonDex',
    },
  },
} as const;
