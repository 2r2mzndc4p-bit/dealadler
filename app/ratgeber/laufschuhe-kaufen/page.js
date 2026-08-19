import { SITE_URL } from '../../../lib/site';
import { findGuide } from '../../../lib/content';

const guide = findGuide('laufschuhe-kaufen');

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
        <a href="/ratgeber">Ratgeber</a> <span aria-hidden="true">›</span> Laufschuhe kaufen
      </nav>

      <h1>{guide.title}</h1>
      <p className="prose-meta">
        Von Philipp Kriete · aktualisiert am 19.08.2026 · Lesezeit rund {guide.readingMinutes} Minuten
      </p>

      <p className="lead">
        Laufschuhe werden mit Dämpfungstechnologien beworben, die sich von Modell zu Modell im
        Namen unterscheiden, aber selten im Grundprinzip. Wichtiger als der Markenname der
        Dämpfung ist, wie der Schuh zum eigenen Laufstil und Einsatzzweck passt.
      </p>

      <h2>Erst der Einsatzzweck, dann der Schuh</h2>
      <p>
        Ein Schuh für 5-km-Läufe im Park hat andere Anforderungen als einer für den Marathon oder
        für Trailläufe. Drei Grundkategorien helfen bei der Vorauswahl:
      </p>
      <ul>
        <li>
          <strong>Alltags- und Einsteigerschuhe.</strong> Ausgewogene Dämpfung, robustes Obermaterial,
          verzeihen kleinere Lauftechnik-Schwächen. Die richtige Wahl für die ersten Laufkilometer
          im Monat.
        </li>
        <li>
          <strong>Tempo- und Wettkampfschuhe.</strong> Leichter, direkter, oft mit einer
          Carbon-Platte in der Sohle. Weniger verzeihend bei falscher Lauftechnik, aber schneller.
        </li>
        <li>
          <strong>Trailschuhe.</strong> Gröberes Profil, stabilerer Auftritt auf unebenem Untergrund,
          meist wasserabweisendes Material. Auf Asphalt fühlen sie sich dagegen unnötig steif an.
        </li>
      </ul>

      <h2>Dämpfung: worauf es wirklich ankommt</h2>
      <p>
        Schaumstofftechnologien mit Markennamen unterscheiden sich in Rückstellverhalten und
        Gewicht, folgen aber demselben Prinzip: Energie beim Aufprall aufnehmen und beim Abdruck
        teilweise zurückgeben. Wie sich das anfühlt, ist individuell und lässt sich aus
        Marketingtexten nicht ablesen – hier hilft nur Anprobieren, im Idealfall mit einer kurzen
        Proberunde im Laden.
      </p>
      <p>
        Wichtiger als die Schaumstoffbezeichnung: die <strong>Sprengung</strong> (Höhenunterschied
        zwischen Ferse und Vorfuß, meist zwischen 0 und 12 mm). Wer von einem klassischen Schuh mit
        hoher Sprengung auf ein Modell mit sehr niedriger Sprengung wechselt, sollte das langsam
        angehen – die Wadenmuskulatur wird anders belastet.
      </p>

      <h2>Passform vor Marke</h2>
      <p>
        Ein zu enger Zehenraum ist die häufigste Ursache für schwarze Zehennägel bei längeren
        Läufen – die Füße schwellen im Lauf der Zeit an. Als Faustregel gilt eine Daumenbreite
        Platz vor dem längsten Zeh, gemessen am Ende eines längeren Spaziergangs, nicht direkt
        morgens. Marken fallen unterschiedlich aus: manche Modelle laufen schmal, andere breit im
        Vorfußbereich, unabhängig von der aufgedruckten Größe.
      </p>

      <h2>Lebensdauer und Wechselintervall</h2>
      <p>
        Die Dämpfung lässt nach etwa 500 bis 800 Kilometern spürbar nach, deutlich bevor die
        Lauffläche sichtbar abgenutzt ist. Wer regelmäßig läuft, profitiert von zwei
        wechselnden Paaren – das verlängert die Lebensdauer beider Schuhe, weil der Schaumstoff
        zwischen den Läufen Zeit hat, sich zu erholen.
      </p>

      <h2>Was von Marketingbegriffen übrig bleibt</h2>
      <ul>
        <li>
          <strong>„Energierückgabe in Prozent".</strong> Laborwerte, die im Alltag kaum spürbar
          sind und zwischen Testverfahren nicht vergleichbar sind.
        </li>
        <li>
          <strong>„Für Pronation optimiert".</strong> Kann helfen, ersetzt aber keine
          Laufanalyse – die gibt es in vielen Fachgeschäften kostenlos dazu.
        </li>
        <li>
          <strong>Carbon-Platte bei Alltagsschuhen.</strong> Bringt vor allem bei hohem Tempo etwas;
          im gemütlichen Lauftempo bleibt der Unterschied gering, der Aufpreis aber nicht.
        </li>
      </ul>

      <h2>Kurzfassung</h2>
      <p>
        Einsatzzweck zuerst festlegen, dann auf Passform statt Markennamen achten, und bei
        deutlichem Sprengungswechsel langsam herantasten. Outlet-Aktionen etablierter Marken sind
        ein guter Zeitpunkt, ein bewährtes Modell günstiger nachzukaufen – für einen kompletten
        Wechsel der Schuhart würde ich vorher im Fachgeschäft anprobieren.
      </p>

      <p>
        Aktuell reduziert im eBay-Outlet:{' '}
        <a
          href="https://www.ebay.de/e/_fashion/asics-outlet?mkcid=1&mkrid=707-53477-19255-0&siteid=77&campid=5339192475&toolid=20014&customid=&mkevt=1"
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
        >
          Asics<span aria-hidden="true">*</span>
        </a>{' '}
        und{' '}
        <a
          href="https://www.ebay.de/e/_fashion/adidas-outlet?mkcid=1&mkrid=707-53477-19255-0&siteid=77&campid=5339192475&toolid=20014&customid=&mkevt=1"
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
        >
          adidas<span aria-hidden="true">*</span>
        </a>
        . Passform und Sprengung bleiben trotzdem die Prüfkriterien, nicht der Rabatt allein – dazu
        mehr im Beitrag{' '}
        <a href="/ratgeber/echter-rabatt-im-outlet">Echter Rabatt im Outlet</a>.
      </p>

      <p className="disclosure">
        Mit <span aria-hidden="true">*</span> markierte Links sind Werbelinks. Kaufst du darüber,
        erhalten wir eine Provision, ohne dass sich der Preis für dich ändert. Preise und
        Verfügbarkeit siehst du direkt bei eBay.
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
