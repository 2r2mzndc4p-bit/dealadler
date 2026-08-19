import AffiliateLink from '../../../components/AffiliateLink';
import { SITE_URL } from '../../../lib/site';
import { findGuide } from '../../../lib/content';

const guide = findGuide('heissluftfritteuse-reinigen');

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
        <a href="/ratgeber">Ratgeber</a> <span aria-hidden="true">›</span> Fritteuse reinigen
      </nav>

      <h1>{guide.title}</h1>
      <p className="prose-meta">
        Von Philipp Kriete · aktualisiert am 19.08.2026 · Lesezeit rund {guide.readingMinutes} Minuten
      </p>

      <p className="lead">
        Die meisten Probleme mit Heißluftfritteusen sind keine Gerätefehler, sondern
        Reinigungsfehler: brennender Geruch beim nächsten Durchgang, rauchende Heizspirale, ein Korb,
        der nicht mehr antihaftend ist. Alle drei lassen sich mit der richtigen Routine vermeiden.
      </p>

      <h2>Nach jeder Nutzung: der Korb</h2>
      <p>
        Fett und Krümel im Korb sind der Hauptgrund für Rauch und Geruch beim nächsten Anschalten –
        nicht ein Defekt, sondern verbranntes Restfett auf der Heizspirale darüber. Der Korb sollte
        deshalb nach jeder Nutzung gereinigt werden, nicht erst wenn er sichtbar verschmutzt ist.
      </p>
      <p>
        Ist der Korb spülmaschinenfest, reicht das. Von Hand: warmes Wasser mit etwas Spülmittel,
        zehn Minuten einweichen lassen, dann mit einem weichen Schwamm reinigen. Auf Stahlwolle und
        Scheuermilch verzichten – sie zerkratzen jede Beschichtung, auch Keramik, und beschleunigen
        damit genau den Verschleiß, den die Beschichtung verhindern soll.
      </p>

      <h2>Das Heizelement: der am häufigsten übersehene Teil</h2>
      <p>
        Über dem Korb sitzt die Heizspirale, und dorthin spritzt beim Garen Fett – sichtbar wird das
        erst, wenn es beim nächsten Anschalten raucht. Ein Blick mit der Taschenlampe nach dem
        Herausnehmen des Korbs zeigt es meist sofort.
      </p>
      <p>
        Reinigung nur im abgekühlten Zustand, Gerät vom Strom trennen. Eine Küchenbürste oder alte
        Zahnbürste, angefeuchtet mit warmem Wasser, löst die meisten Fettreste. Bei hartnäckigen
        Ablagerungen einen feuchten Lappen für zehn Minuten auflegen, dann abwischen. Niemals
        Wasser direkt ins Innere gießen oder das Gerät unter den Wasserhahn halten – im Gehäuse
        sitzen die elektrischen Komponenten.
      </p>

      <h2>Gehäuse und Bedienfeld</h2>
      <p>
        Außen reicht ein feuchtes Tuch. Bei Touch-Bedienfeldern sprüht man das Reinigungsmittel auf
        das Tuch, nie direkt auf die Fläche – Feuchtigkeit kann sonst an den Rand des Displays
        laufen. Essigreiniger oder aggressive Entfetter greifen bei manchen Kunststoffgehäusen die
        Oberfläche an; ein mildes Spülmittel ist die sicherere Wahl.
      </p>

      <h2>Wöchentlich: Schublade und Lüftungsschlitze</h2>
      <p>
        Bei Geräten mit herausnehmbarer Fettauffangschale diese wöchentlich leeren, auch wenn sie
        noch nicht voll aussieht – ranziges Fett riecht deutlich, bevor die Schale optisch voll ist.
        Die Lüftungsschlitze am Gehäuse mit einem trockenen Pinsel oder Staubsaugeraufsatz von
        Fettstaub befreien; zugesetzte Schlitze verschlechtern die Luftzirkulation und damit das
        Ergebnis spürbar.
      </p>

      <h2>Was den Korb wirklich schädigt</h2>
      <ul>
        <li>
          <strong>Metallbesteck.</strong> Zum Wenden Silikon- oder Holzzangen verwenden, keine
          Metallgabel oder -zange – jeder Kratzer ist ein Startpunkt für weiteres Abplatzen.
        </li>
        <li>
          <strong>Kaltes Wasser auf heißen Korb.</strong> Der Temperaturschock kann bei manchen
          Beschichtungen zu feinen Rissen führen. Erst abkühlen lassen.
        </li>
        <li>
          <strong>Backpapier ohne Löcher, das den Boden komplett abdeckt.</strong> Blockiert die
          Luftzirkulation und kann bei direktem Kontakt mit der Heizspirale ein Brandrisiko sein.
          Wenn Papier, dann perforiertes Airfryer-Papier, beschwert mit dem Gargut.
        </li>
      </ul>

      <h2>Wann sich Ersatzteile lohnen</h2>
      <p>
        Ein zerkratzter Korb lässt sich nicht reparieren, aber oft einzeln nachkaufen – deutlich
        günstiger als ein neues Gerät. Modelle mit geteiltem Korb wie die{' '}
        <AffiliateLink asin="B0DJH7TPFY">Cosori Dual Blaze TwinFry</AffiliateLink> oder mit zwei
        Schubladen wie der{' '}
        <AffiliateLink asin="B0F4KKZ7HH">Ninja Foodi DualZone</AffiliateLink> haben mehr
        Einzelteile, die bei starker Nutzung als Erstes verschleißen – meist die Trenngitter oder
        die Antihaftbeschichtung der am stärksten belasteten Zone.
      </p>

      <h2>Kurzfassung</h2>
      <p>
        Korb nach jeder Nutzung, Heizspirale bei Bedarf mit Blick und Bürste prüfen, Fettauffangschale
        wöchentlich leeren. Diese drei Handgriffe verhindern die meisten Probleme, die auf den ersten
        Blick wie ein Gerätedefekt aussehen.
      </p>
      <p>
        Wer noch überlegt, welches Modell überhaupt infrage kommt, findet Hilfe im{' '}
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
