import AffiliateLink from '../../../components/AffiliateLink';
import { SITE_URL } from '../../../lib/site';
import { findGuide } from '../../../lib/content';

const guide = findGuide('heissluftfritteuse-kaufen');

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

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: guide.title,
  description: guide.description,
  datePublished: guide.published,
  dateModified: guide.updated,
  inLanguage: 'de-DE',
  author: { '@type': 'Person', name: 'Philipp Kriete' },
  publisher: { '@type': 'Person', name: 'Philipp Kriete' },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `${SITE_URL}/ratgeber/${guide.slug}`,
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Startseite', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Ratgeber', item: `${SITE_URL}/ratgeber` },
    {
      '@type': 'ListItem',
      position: 3,
      name: guide.title,
      item: `${SITE_URL}/ratgeber/${guide.slug}`,
    },
  ],
};

export default function Ratgeber() {
  return (
    <article className="prose">
      <nav className="breadcrumb" aria-label="Brotkrümelnavigation">
        <a href="/">Start</a> <span aria-hidden="true">›</span>{' '}
        <a href="/ratgeber">Ratgeber</a> <span aria-hidden="true">›</span> Heißluftfritteuse kaufen
      </nav>

      <h1>{guide.title}</h1>
      <p className="prose-meta">
        Von Philipp Kriete · aktualisiert am 18.08.2026 · Lesezeit rund 5 Minuten
      </p>

      <p className="lead">
        Heißluftfritteusen werden mit Wattzahlen und Programmnamen verkauft. Im Alltag entscheidet
        aber etwas anderes darüber, ob das Gerät nach drei Wochen noch benutzt wird oder im Schrank
        verschwindet: die Korbform, die Reinigung und die Frage, ob du eine oder zwei Kammern
        brauchst.
      </p>

      <h2>Die Literangabe sagt weniger, als du denkst</h2>
      <p>
        Sechs Liter klingen nach viel, sind aber kein Maß für die nutzbare Fläche. Entscheidend ist
        die Grundfläche des Korbs, denn Pommes, Gemüse und Hähnchenteile müssen in einer Lage
        liegen, damit die Luft zirkuliert. Zwei Geräte mit identischem Volumen können sich hier
        deutlich unterscheiden: ein hoher, schmaler Korb fasst nominell genauso viel wie ein
        flacher, breiter, backt aber schlechter, weil du stapeln musst.
      </p>
      <p>
        Praktische Faustregel: bis zwei Personen reichen etwa vier bis fünf Liter, ab drei Personen
        wird es unter sechs Litern eng, und wer regelmäßig eine Beilage mitgaren will, braucht
        entweder deutlich mehr Volumen oder zwei Zonen.
      </p>

      <h2>Eine Kammer, zwei Schubladen oder ein teilbarer Korb</h2>
      <p>
        Hier trennen sich die Bauarten, und das ist die wichtigste Entscheidung überhaupt.
      </p>
      <p>
        <strong>Ein Korb</strong> ist die einfachste Lösung, am leichtesten zu reinigen und
        braucht am wenigsten Platz. Nachteil: alles gart mit derselben Temperatur, Beilagen müssen
        also nacheinander laufen. Ein Beispiel für diese Bauart ist die{' '}
        <AffiliateLink asin="B0DJ6ZPS3Y">Cosori TurboBlaze mit 6 Litern</AffiliateLink>, deren
        quadratischer Korb ungewöhnlich viel Grundfläche bietet.
      </p>
      <p>
        <strong>Zwei getrennte Schubladen</strong> lösen das Beilagenproblem wirklich: zwei
        Temperaturen, zwei Zeiten, auf Wunsch gleichzeitig fertig. Der Preis dafür sind zwei kleine
        Kammern statt einer großen – ein Brathähnchen passt in keine davon. Diese Bauart findest du
        etwa beim{' '}
        <AffiliateLink asin="B0F4KKZ7HH">Ninja Foodi DualZone DZ300EU</AffiliateLink>.
      </p>
      <p>
        <strong>Ein teilbarer Korb</strong> ist der Kompromiss der letzten Generation: Trenngitter
        rein und du hast zwei Zonen, Trenngitter raus und du hast eine große Kammer für den Braten.
        Umgesetzt ist das zum Beispiel bei der{' '}
        <AffiliateLink asin="B0DJH7TPFY">Cosori Dual Blaze TwinFry mit 10 Litern</AffiliateLink>.
        Der Haken: solche Geräte sind groß und brauchen entsprechend Stellfläche.
      </p>

      <h2>Beschichtung und Reinigung</h2>
      <p>
        Der Korb landet in der Praxis oft genug in der Spülmaschine, dass „spülmaschinenfest" kein
        Marketingpunkt, sondern ein Ausschlusskriterium ist. Achte zusätzlich darauf, ob nur der
        Korb oder auch das Gitter und ein mitgeliefertes Backblech spülmaschinenfest sind – bei
        vielen Modellen gilt es nur für einen Teil.
      </p>
      <p>
        Keramikbeschichtungen werden derzeit stark bewerben, weil sie ohne PFAS auskommen. Sie sind
        härter als klassische Antihaftschichten, aber empfindlicher gegen Schläge. Metallzangen und
        Scheuermilch verkürzen die Lebensdauer jeder Beschichtung, unabhängig vom Material.
      </p>

      <h2>Lautstärke wird unterschätzt</h2>
      <p>
        Eine Heißluftfritteuse ist im Kern ein Lüfter, und der läuft je nach Gericht zwanzig Minuten
        und länger. Wer eine offene Küche hat, merkt den Unterschied zwischen einem gewöhnlichen
        Motor und einem DC-Motor deutlich. Herstellerangaben zur Dezibelzahl sind selten
        vergleichbar, aber Angaben zu Lüfterstufen sind ein Hinweis: Geräte mit mehreren Stufen
        laufen im Normalbetrieb meist ruhiger.
      </p>

      <h2>Worauf du nicht achten musst</h2>
      <ul>
        <li>
          <strong>Programmanzahl.</strong> Ob acht oder zwölf Voreinstellungen aufgedruckt sind,
          ändert nichts – dahinter steckt jeweils nur eine Kombination aus Temperatur und Zeit, die
          du auch selbst einstellst.
        </li>
        <li>
          <strong>App-Steuerung.</strong> Klingt gut, wird aber kaum genutzt, weil du zum Wenden
          ohnehin in der Küche stehen musst.
        </li>
        <li>
          <strong>Wattzahl als Qualitätsmerkmal.</strong> Mehr Watt heißt vor allem schnelleres
          Aufheizen, nicht besseres Ergebnis. Die Luftführung entscheidet.
        </li>
        <li>
          <strong>Prozentangaben zur Energieersparnis.</strong> Sie beziehen sich auf den Vergleich
          mit einem vorgeheizten Backofen bei kleinen Portionen. Für große Mengen stimmt die
          Rechnung nicht mehr.
        </li>
      </ul>

      <h2>Kurzfassung</h2>
      <p>
        Frag dich zuerst, ob du regelmäßig zwei Dinge gleichzeitig garen willst. Lautet die Antwort
        ja, entscheide zwischen zwei Schubladen und einem teilbaren Korb – alles andere ist
        Detailfrage. Lautet sie nein, nimm das Gerät mit der größten Grundfläche, das auf deine
        Arbeitsplatte passt, und achte darauf, dass alle Einsätze in die Spülmaschine dürfen.
      </p>

      <p className="disclosure">
        Mit <span aria-hidden="true">*</span> markierte Links sind Werbelinks. Kaufst du darüber,
        erhalten wir eine Provision, ohne dass sich der Preis für dich ändert. Aktuelle Preise und
        die Verfügbarkeit siehst du direkt bei Amazon.
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </article>
  );
}
