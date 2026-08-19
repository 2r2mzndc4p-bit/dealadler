export const metadata = {
  title: 'Datenschutzerklärung',
  robots: { index: false, follow: true },
};

export default function Datenschutz() {
  return (
    <div className="legal-content">
      <h1>Datenschutzerklärung</h1>
      <p className="legal-meta">Stand: 18.08.2026</p>

      <h2>1. Verantwortlicher</h2>
      <p>
        Philipp Kriete
        <br />
        Brümmerhoferweg 9
        <br />
        27404 Zeven
        <br />
        E-Mail: <a href="mailto:kontakt@dealadler.de">kontakt@dealadler.de</a>
      </p>

      <h2>2. Hosting</h2>
      <p>
        Diese Website wird bei Vercel Inc. gehostet. Beim Aufruf verarbeitet Vercel technisch
        notwendige Server-Logdaten (IP-Adresse, Zeitpunkt, abgerufene Ressource, Referrer, Browser-
        und Gerätekennung). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
        am sicheren, störungsfreien Betrieb). Mit Vercel besteht ein Auftragsverarbeitungsvertrag;
        die Übermittlung in die USA erfolgt auf Basis der EU-Standardvertragsklauseln.
      </p>

      <h2>3. Cookies</h2>
      <p>
        Diese Website setzt keine einwilligungspflichtigen Cookies und bindet keine Analyse- oder
        Tracking-Dienste ein. Es gibt daher keinen Consent-Banner.
      </p>

      <h2>4. Partnerprogramme</h2>
      <h3>Amazon</h3>
      <p>
        Wir nehmen am Amazon-Partnerprogramm teil. Beim Klick auf einen Werbelink werden Sie zu
        amazon.de weitergeleitet; dabei übermittelt Ihr Browser Daten (unter anderem IP-Adresse und
        Referrer) an Amazon, das die Zuordnung eines Kaufs über eine Partner-ID vornimmt. Für diese
        Verarbeitung ist Amazon verantwortlich. Produktbilder werden von Amazon-Servern geladen,
        wodurch bereits beim Seitenaufruf Ihre IP-Adresse an Amazon übermittelt wird.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Finanzierung
        des Angebots). Weitere Informationen finden Sie in der Datenschutzerklärung von Amazon.
      </p>

      <h3>eBay</h3>
      <p>
        Wir nehmen am eBay Partner Network (EPN) teil. Klicken Sie auf einen eBay-Werbelink, werden
        Sie zu ebay.de weitergeleitet. Der Link enthält Parameter zur Zuordnung des Klicks
        (Kampagnen- und Rotationskennung); dabei übermittelt Ihr Browser Daten wie IP-Adresse und
        Referrer an eBay, das Klick und Kauf über diese Kennungen der Website zuordnet.
        Verantwortlich für diese Verarbeitung ist eBay. Rechtsgrundlage für das Setzen der Links ist
        Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Finanzierung des Angebots).
        Einzelheiten stehen in der Datenschutzerklärung von eBay.
      </p>

      <h2>5. Kontaktaufnahme per E-Mail</h2>
      <p>
        Schreiben Sie uns, verarbeiten wir Ihre Angaben ausschließlich zur Bearbeitung der Anfrage
        (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Die Nachrichten werden gelöscht, sobald sie nicht mehr
        benötigt werden und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.
      </p>

      <h2>6. Ihre Rechte</h2>
      <ul>
        <li>Auskunft (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch gegen Verarbeitungen auf Basis von Art. 6 Abs. 1 lit. f DSGVO (Art. 21 DSGVO)</li>
        <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
      </ul>
      <p>
        Zuständige Aufsichtsbehörde ist die Landesbeauftragte für den Datenschutz Niedersachsen.
      </p>
    </div>
  );
}
