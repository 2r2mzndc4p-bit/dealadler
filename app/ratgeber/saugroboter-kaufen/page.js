import AffiliateLink from '../../../components/AffiliateLink';
import { SITE_URL } from '../../../lib/site';
import { findGuide } from '../../../lib/content';

const guide = findGuide('saugroboter-kaufen');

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
        <a href="/ratgeber">Ratgeber</a> <span aria-hidden="true">›</span> Saugroboter
      </nav>

      <h1>{guide.title}</h1>
      <p className="prose-meta">
        Von Philipp Kriete · aktualisiert am 18.08.2026 · Lesezeit rund {guide.readingMinutes} Minuten
      </p>

      <p className="lead">
        Auf Saugroboter-Verpackungen steht eine Pascal-Zahl, und sie wird von Generation zu
        Generation größer. Sie ist die am leichtesten messbare Kennzahl und deshalb die am
        auffälligsten gedruckte. Über den Alltag entscheidet sie kaum.
      </p>

      <h2>Navigation ist das wichtigste Kriterium</h2>
      <p>
        Ein Roboter, der den Raum nicht versteht, fährt zufällig umher, verpasst Flächen und braucht
        für dieselbe Wohnung ein Vielfaches der Zeit. Drei Bauarten sind im Handel:
      </p>
      <ul>
        <li>
          <strong>Zufallsprinzip</strong> mit Stoßsensoren. Günstig, aber ohne Karte, ohne
          Raumauswahl und ohne verlässliche Abdeckung. Für mehr als ein Zimmer nicht sinnvoll.
        </li>
        <li>
          <strong>Kamerabasierte Navigation.</strong> Funktioniert, braucht aber Licht und arbeitet
          im Dunkeln schlechter.
        </li>
        <li>
          <strong>LiDAR.</strong> Rotierender Laser auf dem Gehäuse, erstellt eine maßhaltige Karte
          und funktioniert unabhängig vom Licht. Erkennbar am kleinen Turm auf der Oberseite – der
          zugleich der Grund ist, warum solche Modelle nicht unter jedes Sofa passen.
        </li>
      </ul>
      <p>
        LiDAR ist inzwischen auch in der Mittelklasse verbreitet, etwa beim{' '}
        <AffiliateLink asin="B0DT4FJJXM">Roborock Q7 M5</AffiliateLink>. Unter dieser Ausstattung
        würde ich nicht mehr kaufen, weil ohne Karte auch die praktischen Funktionen fehlen:
        Sperrzonen, einzelne Räume reinigen, Zeitpläne pro Zimmer.
      </p>

      <h2>Haare sind das eigentliche Problem</h2>
      <p>
        Wer Haustiere hat oder lange Haare, kennt den wöchentlichen Vorgang: Bürste ausbauen, Haare
        mit der Schere aufschneiden, wieder einbauen. Genau hier trennen sich die Geräte, und der
        Punkt steht selten groß auf der Packung. Achte auf Begriffe wie Anti-Tangle, DuoRoller oder
        Doppelbürste – gemeint sind Konstruktionen, bei denen die Haare in Richtung Ansaugkanal
        gefördert statt auf der Achse aufgewickelt werden. Das spart mehr Zeit als jede
        Saugkraftsteigerung.
      </p>

      <h2>Wischfunktion: nützlich, aber nicht als Ersatz</h2>
      <p>
        Ein feuchtes Tuch unter dem Roboter hält Hartböden zwischen zwei Grundreinigungen sauber.
        Angetrocknete Flecken löst es nicht, und ohne Wischwasser-Wechsel verteilt der Roboter bei
        größeren Flächen Schmutzwasser. Zwei Dinge machen den Unterschied:
      </p>
      <ul>
        <li>
          <strong>Mopp-Anhebung.</strong> Ohne sie fährt der Roboter mit feuchtem Tuch über
          Teppiche. Alles ab etwa 8 mm Hub ist brauchbar.
        </li>
        <li>
          <strong>Rotierende statt schleifende Pads.</strong> Passiv gezogene Tücher wischen kaum,
          sie wischen nur nass.
        </li>
      </ul>

      <h2>Absaugstation: die Frage nach den Folgekosten</h2>
      <p>
        Eine Station, die den Staubbehälter selbst entleert, senkt den Aufwand auf wenige Griffe pro
        Monat – und erhöht die laufenden Kosten, weil sie Staubbeutel braucht. Stationen mit
        Moppwäsche und Trocknung nehmen zusätzlich Wasseranschluss oder regelmäßiges Nachfüllen in
        Kauf und brauchen deutlich mehr Stellfläche als der Roboter selbst.
      </p>
      <p>
        Rechne vor dem Kauf die Verbrauchsteile durch: Staubbeutel, Seitenbürsten, Hauptbürste,
        Filter und Wischpads. Bei manchen Modellen summiert sich das über zwei Jahre auf einen
        erheblichen Teil des Kaufpreises. Ersatzteile aus Zubehörsets von Drittanbietern gibt es
        praktisch für jedes verbreitete Modell – bei Nischenmodellen dagegen oft nicht, was auch ein
        Argument für einen gängigen Hersteller ist.
      </p>

      <h2>Was vor dem Kauf zu klären ist</h2>
      <ul>
        <li>
          <strong>Höhe der Möbelunterkanten messen.</strong> Ein Roboter, der nicht unter Sofa oder
          Bett fährt, löst das Problem nur halb. LiDAR-Modelle sind meist rund 9,5 cm hoch,
          Flachbauformen um 8 cm.
        </li>
        <li>
          <strong>Türschwellen prüfen.</strong> Übliche Kletterhöhe liegt bei 2 cm.
        </li>
        <li>
          <strong>Kabel und Kleinteile.</strong> Jeder Roboter zieht Ladekabel ein. Hindernisserkennung
          hilft, ersetzt aber kein Aufräumen.
        </li>
      </ul>

      <h2>Kurzfassung</h2>
      <p>
        LiDAR-Navigation, ein Bürstensystem gegen aufgewickelte Haare und eine realistische
        Rechnung für Verbrauchsteile – das sind die drei Punkte, die nach einem Jahr noch zählen. Die
        Pascal-Zahl ist der am leichtesten zu vermarktende und am wenigsten aussagekräftige Wert auf
        der Verpackung.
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
