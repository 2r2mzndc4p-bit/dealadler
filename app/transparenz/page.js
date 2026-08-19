export const metadata = {
  title: 'Wie wir auswählen',
  description:
    'Wie Produkte auf DealAdler landen, wie wir Geld verdienen und was wir bewusst nicht machen.',
  alternates: { canonical: '/transparenz' },
};

export default function Transparenz() {
  return (
    <article className="prose">
      <nav className="breadcrumb" aria-label="Brotkrümelnavigation">
        <a href="/">Start</a> <span aria-hidden="true">›</span> Wie wir auswählen
      </nav>

      <h1>Wie wir auswählen</h1>
      <p className="prose-meta">Stand: 18.08.2026</p>

      <p className="lead">
        DealAdler finanziert sich über Werbelinks. Das schafft einen Interessenkonflikt, den man
        nicht wegdiskutieren, sondern nur offenlegen kann. Hier steht, wie wir damit umgehen.
      </p>

      <h2>Wie wir Geld verdienen</h2>
      <p>
        Wir nehmen am Amazon-Partnerprogramm und am eBay Partner Network teil. Kauft jemand über
        einen unserer Links, erhalten wir eine Provision vom Verkaufspreis. Für den Käufer ändert sich der Preis nicht. Werbelinks
        sind im Text mit einem Sternchen und technisch als <code>sponsored</code> gekennzeichnet.
      </p>

      <h2>Was wir nicht machen</h2>
      <ul>
        <li>
          <strong>Keine bezahlten Platzierungen.</strong> Kein Hersteller kann sich eine Aufnahme
          oder eine bessere Position kaufen. Wir nehmen kein Geld von Marken.
        </li>
        <li>
          <strong>Keine Testsieger-Behauptungen.</strong> Wir haben kein Labor. Wo wir uns auf
          Herstellerangaben oder Nutzerberichte stützen, steht das dabei.
        </li>
        <li>
          <strong>Keine erfundene Dringlichkeit.</strong> Keine Countdown-Uhren, keine
          „nur heute"-Hinweise.
        </li>
      </ul>

      <h2>Warum hier keine Preise stehen</h2>
      <p>
        Die Richtlinien des Amazon-Partnerprogramms erlauben Preisangaben nur, wenn sie über die
        Amazon-Schnittstelle abgerufen wurden und höchstens 24 Stunden alt sind. Diesen Zugang haben
        wir derzeit nicht. Ein aus zweiter Hand recherchierter Preis wäre schnell falsch – deshalb
        verlinken wir auf die Produktseite, wo der aktuelle Preis steht.
      </p>

      <h2>Wie ein Produkt oder eine Aktion hier landet</h2>
      <p>
        DealAdler zeigt zwei Arten von Inhalt, mit unterschiedlichen Kriterien.
      </p>
      <p><strong>Ausgewählte Produkte</strong> (mit eigenem Ratgeber-Text):</p>
      <ol>
        <li>
          Es ist auf amazon.de oder ebay.de tatsächlich verfügbar – die Artikelnummer wird einzeln
          geprüft.
        </li>
        <li>
          Es passt zu einer Frage, die wir im Ratgeber beantworten. Produkte ohne redaktionellen
          Zusammenhang nehmen wir nicht auf.
        </li>
        <li>Ersatz- und Verbrauchsteile sind längerfristig erhältlich.</li>
        <li>Die Einordnung schreiben wir selbst, statt Werbetexte zu übernehmen.</li>
      </ol>
      <p><strong>Rabattaktionen</strong> (die Kacheln oben auf der Startseite):</p>
      <ol>
        <li>Die Aktion kommt direkt aus dem eBay-Partnernetzwerk und ist real – wir erfinden keine Rabatte.</li>
        <li>Wir schreiben nur den Rabatt und die Marke, den die Aktionsseite selbst angibt.</li>
        <li>Läuft eine Aktion ab, verschwindet sie automatisch von der Seite.</li>
      </ol>
      <p>
        Wichtig: Bei Rabattaktionen prüfen wir nicht jedes einzelne Angebot der Aktion – das ist bei
        Kategorie- und Outlet-Seiten mit hunderten Artikeln praktisch nicht möglich. Wir verlinken
        die Aktion, du entscheidest im Shop, ob ein konkretes Angebot für dich passt.
      </p>

      <h2>Fehler</h2>
      <p>
        Wenn dir eine falsche Angabe auffällt, schreib bitte an{' '}
        <a href="mailto:kontakt@dealadler.de">kontakt@dealadler.de</a>. Korrekturen tragen wir mit
        Datum nach.
      </p>
    </article>
  );
}
