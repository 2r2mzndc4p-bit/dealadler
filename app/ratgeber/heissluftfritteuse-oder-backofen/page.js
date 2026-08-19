import AffiliateLink from '../../../components/AffiliateLink';
import { SITE_URL } from '../../../lib/site';
import { findGuide } from '../../../lib/content';

const guide = findGuide('heissluftfritteuse-oder-backofen');

export const metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: `/ratgeber/${guide.slug}` },
  openGraph: {
    type: 'article',
    title: guide.title,
    description: guide.description,
    url: `${SITE_URL}/ratgeber/${guide.slug}`,
    publishedTime: guide.published,
    modifiedTime: guide.updated,
  },
};

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: 'de-DE',
    author: { '@type': 'Person', name: 'Philipp Kriete' },
    publisher: { '@type': 'Person', name: 'Philipp Kriete' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/ratgeber/${guide.slug}` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Ratgeber', item: `${SITE_URL}/ratgeber` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: `${SITE_URL}/ratgeber/${guide.slug}` },
    ],
  },
];

export default function Ratgeber() {
  return (
    <article className="prose">
      <nav className="breadcrumb" aria-label="Brotkrümelnavigation">
        <a href="/">Start</a> <span aria-hidden="true">›</span>{' '}
        <a href="/ratgeber">Ratgeber</a> <span aria-hidden="true">›</span> Fritteuse oder Backofen
      </nav>

      <h1>{guide.title}</h1>
      <p className="prose-meta">
        Von Philipp Kriete · aktualisiert am 18.08.2026 · Lesezeit rund {guide.readingMinutes} Minuten
      </p>

      <p className="lead">
        Heißluftfritteusen werden gern als Ofenersatz verkauft. Technisch sind sie kleine
        Umluftöfen – der Unterschied liegt nicht im Prinzip, sondern in der Größe des Garraums. Und
        genau daraus ergibt sich, wann sich das zusätzliche Gerät lohnt und wann es nur Platz kostet.
      </p>

      <h2>Warum die Fritteuse schneller ist</h2>
      <p>
        Ein Backofen heizt 30 bis 60 Liter Luft auf, eine Heißluftfritteuse vier bis zehn. Weniger
        Volumen heißt kürzere Vorheizzeit, und der stärkere Lüfter bläst die heiße Luft direkt am
        Gargut vorbei statt sie im Raum zu bewegen. Das Ergebnis: knusprigere Oberfläche bei
        kürzerer Zeit – nicht wegen einer neuen Technologie, sondern wegen Geometrie.
      </p>
      <p>
        Derselbe Effekt ist auch die Grenze. Sobald das Gargut den Korb füllt, bricht die
        Luftzirkulation zusammen und das Gerät gart schlechter als der Ofen mit einem Blech.
      </p>

      <h2>Was von den Energiespar-Prozenten übrig bleibt</h2>
      <p>
        Angaben wie „45 % energiesparender" beziehen sich auf einen vorgeheizten Backofen mit einer
        kleinen Portion. Diese Rechnung stimmt für zwei Portionen Pommes. Sie stimmt nicht mehr,
        wenn du für vier Personen kochst und die Fritteuse zwei Durchgänge braucht, während der Ofen
        alles auf einem Blech schafft. Ab dem zweiten Durchgang verliert die Fritteuse ihren
        Vorsprung, weil sie einmal aufheizt, einmal abkühlt und wieder aufheizt.
      </p>
      <p>
        Realistisch ist der Stromvorteil also kein Argument für die Anschaffung. Er ist ein
        Nebeneffekt, wenn du ohnehin oft kleine Mengen zubereitest.
      </p>

      <h2>Vier Situationen, in denen die Fritteuse gewinnt</h2>
      <ul>
        <li>
          <strong>Ein- oder Zweipersonenhaushalt.</strong> Wer selten mehr als zwei Portionen macht,
          heizt sonst dauernd einen halbleeren Ofen auf.
        </li>
        <li>
          <strong>Aufbacken und Aufwärmen.</strong> Brötchen vom Vortag, Pizzareste, Frittiertes vom
          Lieferservice – hier ist der Unterschied zur Mikrowelle drastisch und der Ofen zu träge.
        </li>
        <li>
          <strong>Zwei Gerichte mit unterschiedlicher Temperatur.</strong> Das schafft ein Ofen ohne
          Zweizonenbetrieb nicht. Geräte mit getrennten Kammern wie der{' '}
          <AffiliateLink asin="B0F4KKZ7HH">Ninja Foodi DualZone</AffiliateLink> sind dafür gebaut.
        </li>
        <li>
          <strong>Sommer.</strong> Ein Backofen heizt die Küche mit, eine Fritteuse deutlich
          weniger.
        </li>
      </ul>

      <h2>Drei Situationen, in denen sie im Schrank landet</h2>
      <ul>
        <li>
          <strong>Regelmäßig für vier oder mehr Personen.</strong> Dann brauchst du ein großes
          Gerät, etwa mit teilbarem 10-Liter-Korb wie die{' '}
          <AffiliateLink asin="B0DJH7TPFY">Cosori Dual Blaze TwinFry</AffiliateLink>, oder du bleibst
          beim Ofen.
        </li>
        <li>
          <strong>Wenig Arbeitsfläche.</strong> Ein Gerät, das nach jeder Nutzung weggeräumt werden
          muss, wird nach zwei Wochen nicht mehr benutzt. Das ist der häufigste Grund, warum
          Heißluftfritteusen ungenutzt bleiben.
        </li>
        <li>
          <strong>Kuchen und Aufläufe.</strong> Die starke Luftbewegung trocknet Teig aus und bläst
          leichte Zutaten umher. Dafür bleibt der Ofen zuständig.
        </li>
      </ul>

      <h2>Kurzfassung</h2>
      <p>
        Die Fritteuse ersetzt den Ofen nicht, sie ergänzt ihn für kleine Portionen und knusprige
        Oberflächen. Kaufentscheidend ist deshalb nicht die Frage „besser als der Ofen", sondern:
        habe ich einen festen Stellplatz dafür, und koche ich regelmäßig kleine Mengen? Bei zweimal
        ja lohnt es sich. Bei einmal nein wird es ein teurer Küchenschrankbewohner.
      </p>
      <p>
        Welche Bauart dann passt, steht im{' '}
        <a href="/ratgeber/heissluftfritteuse-kaufen">Ratgeber zur Kaufentscheidung</a>.
      </p>

      <p className="disclosure">
        Mit <span aria-hidden="true">*</span> markierte Links sind Werbelinks. Kaufst du darüber,
        erhalten wir eine Provision, ohne dass sich der Preis für dich ändert. Preise und
        Verfügbarkeit siehst du direkt bei Amazon.
      </p>

      {schema.map((entry, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
        />
      ))}
    </article>
  );
}
