export const metadata = {
  title: 'Impressum',
  robots: { index: false, follow: true },
};

export default function Impressum() {
  return (
    <div className="legal-content">
      <h1>Impressum</h1>
      <p className="legal-meta">Stand: 18.08.2026</p>

      <h2>Anbieterkennzeichnung nach § 5 DDG</h2>
      <p>
        <strong>Philipp Kriete</strong>
        <br />
        Brümmerhoferweg 9
        <br />
        27404 Zeven
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:kontakt@dealadler.de">kontakt@dealadler.de</a>
        <br />
        Website: <a href="https://dealadler.de">dealadler.de</a>
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        Philipp Kriete
        <br />
        Brümmerhoferweg 9
        <br />
        27404 Zeven
      </p>

      <h2>Hinweis zu Werbelinks</h2>
      <p>
        Diese Website nimmt am Amazon-Partnerprogramm und am eBay Partner Network teil. Als
        Partner verdienen wir an qualifizierten Käufen über die hier gesetzten Werbelinks. Für
        Käufer entstehen dadurch keine Mehrkosten. Alle Werbelinks sind entsprechend
        gekennzeichnet.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Die Inhalte dieser Website wurden mit Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und
        Aktualität kann keine Gewähr übernommen werden. Als Diensteanbieter sind wir nach § 7 Abs. 1
        DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
      </p>

      <h2>Externe Links und Preisangaben</h2>
      <p>
        Diese Website verlinkt auf externe Seiten Dritter (amazon.de, ebay.de), auf deren Inhalte
        wir keinen Einfluss haben. Für diese fremden Inhalte kann keine Gewähr übernommen werden; die
        verlinkten Angebote unterliegen der Verantwortung des jeweiligen Anbieters. Maßgeblich ist
        ausschließlich der zum Zeitpunkt des Kaufs im Shop angezeigte Preis und die dort angegebene
        Verfügbarkeit.
      </p>

      <h2>Streitschlichtung</h2>
      <p>
        Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </div>
  );
}
