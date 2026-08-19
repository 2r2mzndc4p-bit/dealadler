/** Redaktionelle Seiten. Einzige Quelle für Navigation, Übersicht und Sitemap. */
export const guides = [
  {
    slug: 'heissluftfritteuse-kaufen',
    title: 'Heißluftfritteuse kaufen: worauf es wirklich ankommt',
    teaser:
      'Korbfläche statt Literangabe, eine Kammer oder zwei, und welche Werbeversprechen im Alltag nichts bedeuten.',
    description:
      'Korbgröße, eine Kammer oder zwei, Beschichtung, Lautstärke – die Punkte, die im Alltag den Unterschied machen, und die Werbeversprechen, die keinen machen.',
    category: 'Küche',
    published: '2026-08-18',
    updated: '2026-08-18',
    readingMinutes: 5,
  },
  {
    slug: 'heissluftfritteuse-oder-backofen',
    title: 'Heißluftfritteuse oder Backofen: wann sich das Extragerät lohnt',
    teaser:
      'Der Energievergleich stimmt nur für kleine Portionen. Vier Situationen, in denen die Fritteuse gewinnt – und drei, in denen sie im Schrank landet.',
    description:
      'Wann eine Heißluftfritteuse den Backofen wirklich ersetzt, wann nicht, und was von den Energiespar-Prozenten der Hersteller übrig bleibt.',
    category: 'Küche',
    published: '2026-08-18',
    updated: '2026-08-18',
    readingMinutes: 4,
  },
  {
    slug: 'saugroboter-kaufen',
    title: 'Saugroboter kaufen: was die Pascal-Zahl verschweigt',
    teaser:
      'Navigation, Bürstenkonstruktion und Wartungsaufwand entscheiden über den Alltag. Die Saugkraft in Pascal steht nur deshalb so groß auf der Packung, weil sie leicht zu messen ist.',
    description:
      'Worauf es bei Saugrobotern ankommt: LiDAR-Navigation, Anti-Tangle-Systeme, Wischfunktion, Absaugstation und laufende Kosten für Verbrauchsteile.',
    category: 'Reinigung',
    published: '2026-08-18',
    updated: '2026-08-18',
    readingMinutes: 6,
  },
  {
    slug: 'heissluftfritteuse-reinigen',
    title: 'Heißluftfritteuse richtig reinigen',
    teaser:
      'Der Korb ist nicht der einzige Teil, der regelmäßig dran muss. Was Rauch und Geruch beim nächsten Anschalten wirklich verursacht.',
    description:
      'Wie Korb, Heizelement und Fettauffangschale einer Heißluftfritteuse richtig gereinigt werden – und welche Gewohnheiten die Beschichtung beschädigen.',
    category: 'Küche',
    published: '2026-08-19',
    updated: '2026-08-19',
    readingMinutes: 5,
  },
  {
    slug: 'echter-rabatt-im-outlet',
    title: 'Wie erkennt man einen echten Rabatt im Outlet',
    teaser:
      '„Bis zu 60 % sparen" bezieht sich fast immer auf die UVP – und die sagt wenig über den tatsächlichen Marktpreis. Ein kurzer Gegencheck reicht.',
    description:
      'Warum UVP-Rabatte in Outlets rechnerisch stimmen und trotzdem wenig aussagen, und mit welchem kurzen Gegencheck sich ein echtes Schnäppchen von einem wiederhergestellten Normalpreis unterscheiden lässt.',
    category: 'Ratgeber',
    published: '2026-08-19',
    updated: '2026-08-19',
    readingMinutes: 4,
  },
  {
    slug: 'laufschuhe-kaufen',
    title: 'Laufschuhe kaufen: worauf es bei Dämpfung und Passform ankommt',
    teaser:
      'Markennamen für Dämpfungsschaum sagen wenig aus. Einsatzzweck, Sprengung und Passform entscheiden, ob ein Schuh im Alltag funktioniert.',
    description:
      'Wie man Laufschuhe nach Einsatzzweck, Dämpfung, Sprengung und Passform auswählt statt nach Markenname der Dämpfungstechnologie.',
    category: 'Mode',
    published: '2026-08-19',
    updated: '2026-08-19',
    readingMinutes: 5,
  },
];

export function findGuide(slug) {
  const guide = guides.find((entry) => entry.slug === slug);
  if (!guide) throw new Error(`Kein Ratgeber mit slug "${slug}" in lib/content.js`);
  return guide;
}

export function guidesForCategory(category) {
  return guides.filter((guide) => guide.category === category);
}
