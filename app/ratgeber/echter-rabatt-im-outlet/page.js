import { SITE_URL } from '../../../lib/site';
import { findGuide } from '../../../lib/content';

const guide = findGuide('echter-rabatt-im-outlet');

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
        <a href="/ratgeber">Ratgeber</a> <span aria-hidden="true">›</span> Echter Rabatt im Outlet
      </nav>

      <h1>{guide.title}</h1>
      <p className="prose-meta">
        Von Philipp Kriete · aktualisiert am 19.08.2026 · Lesezeit rund {guide.readingMinutes} Minuten
      </p>

      <p className="lead">
        „Bis zu 60 % sparen" steht über fast jeder Outlet-Kategorie. Die Zahl ist meist korrekt und
        trotzdem oft wenig aussagekräftig – nicht weil sie erfunden wäre, sondern weil sie sich auf
        die Referenz bezieht, die für den Käufer am wenigsten interessant ist.
      </p>

      <h2>Wovon wird eigentlich reduziert?</h2>
      <p>
        „Bis zu X % sparen ggü. UVP" heißt: verglichen mit der unverbindlichen
        Preisempfehlung des Herstellers – dem Preis, zu dem ein Artikel bei Markteinführung gelistet
        wurde. Bei Mode und Schuhen ist diese Zahl oft der höchste Preis, den ein Artikel je hatte;
        im regulären Handel wird selten zur vollen UVP verkauft. Ein Rabatt von 60 % gegenüber der
        UVP kann deshalb bedeuten, dass der Artikel schon vorher deutlich günstiger zu haben war –
        oder eben nicht. Ohne einen zweiten Anhaltspunkt lässt sich das aus der Prozentzahl allein
        nicht ablesen.
      </p>
      <p>
        Die zweite Falle: „Bis zu" bezieht sich meist auf ein einzelnes Produkt oder eine kleine
        Auswahl der Kategorie. Die Mehrzahl der Artikel liegt darunter, oft deutlich.
      </p>

      <h2>Drei Minuten Gegencheck, die sich lohnen</h2>
      <ol>
        <li>
          <strong>Preisverlauf ansehen.</strong> Browser-Erweiterungen für Preisverläufe zeigen, ob
          ein Artikel in den letzten Wochen schon einmal zu einem ähnlichen oder niedrigeren Preis
          zu haben war. Ein Rabatt, der genau den Preis von vor vier Wochen wiederherstellt, ist
          keine Ersparnis.
        </li>
        <li>
          <strong>Denselben Artikel woanders suchen.</strong> Ein kurzer Vergleich bei einem zweiten
          Händler zeigt, ob der reduzierte Preis tatsächlich unter dem aktuellen Marktniveau liegt
          oder nur unter der UVP.
        </li>
        <li>
          <strong>Größen- und Farbverfügbarkeit prüfen.</strong> Outlet-Aktionen laufen oft über
          Monate, aber beliebte Größen sind meist zuerst weg. Bleibt nur noch eine Randgröße übrig,
          ist der Rabatt zwar real, aber faktisch nicht mehr nutzbar.
        </li>
      </ol>

      <h2>Warum die Aktion trotzdem einen Blick wert sein kann</h2>
      <p>
        Nichts davon heißt, dass Outlet-Rabatte unseriös sind – die Prozentangabe stimmt in der
        Regel rechnerisch, sie beantwortet nur nicht automatisch die Frage „lohnt sich das für
        mich". Bei Artikeln mit stabilem UVP-Preisgefüge, etwa etablierten Marken im mittleren
        Preissegment, ist der Abstand zwischen UVP und realistischem Straßenpreis meist kleiner als
        bei stark auf- und abpreisenden Fast-Fashion-Marken. Dort ist ein UVP-Rabatt aussagekräftiger.
      </p>

      <h2>Wann eine Outlet-Aktion eher zum Vorbeischauen als zum Sofortkauf einlädt</h2>
      <ul>
        <li>Die Kategorie ist sehr breit („Mode-Outlet") statt auf eine Marke oder ein Produkt bezogen.</li>
        <li>Es gibt keinen Hinweis auf den Zeitpunkt der letzten Preisänderung.</li>
        <li>Die Aktion läuft seit vielen Monaten unverändert – ein Indiz, dass die UVP selten unterschritten wird.</li>
      </ul>

      <h2>Kurzfassung</h2>
      <p>
        Eine UVP-Rabattangabe ist eine Rechnung, keine Bewertung. Sie sagt, wie weit der aktuelle
        Preis von der Ursprungsempfehlung entfernt ist – nicht, ob das ein guter Deal ist. Zwei bis
        drei Minuten Gegencheck vor dem Kauf trennen die beiden Fälle zuverlässig.
      </p>

      <p className="disclosure">
        Dieser Beitrag bewirbt kein bestimmtes Produkt. Aktuelle Rabattaktionen findest du auf der{' '}
        <a href="/">Startseite</a>.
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
