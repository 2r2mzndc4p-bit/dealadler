import './globals.css';
import { SITE_URL } from '../lib/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'DealAdler.de – Schnäppchen und Rabattaktionen',
    template: '%s | DealAdler.de',
  },
  description:
    'Aktuelle Rabattaktionen und ausgewählte Produkte – kurz eingeordnet statt durchgeschleust. Plus Ratgeber, die vor dem Kauf weiterhelfen.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: SITE_URL,
    siteName: 'DealAdler.de',
    title: 'DealAdler.de – Schnäppchen und Rabattaktionen',
    description: 'Aktuelle Rabattaktionen und ausgewählte Produkte, kurz eingeordnet statt durchgeschleust.',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'DealAdler.de',
  url: SITE_URL,
  inLanguage: 'de-DE',
  publisher: {
    '@type': 'Person',
    name: 'Philipp Kriete',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>
        <a href="#inhalt" className="skip-link">Zum Inhalt springen</a>

        <header className="header">
          <div className="container header-inner">
            <a href="/" className="logo" aria-label="DealAdler Startseite">
              <span aria-hidden="true">🦅</span> DealAdler
            </a>
            <nav className="header-nav" aria-label="Hauptnavigation">
              <a href="/">Funde</a>
              <a href="/ratgeber">Ratgeber</a>
            </nav>
          </div>
        </header>

        <main id="inhalt" className="container">
          {children}
        </main>

        <footer className="footer">
          <div className="container">
            <p className="affiliate-note">
              <strong>Anzeige / Werbelinks:</strong> Als Partner von Amazon und eBay verdienen wir
              an qualifizierten Käufen. Für dich ändert sich der Preis dadurch nicht.
            </p>
            <p>
              Preise und Verfügbarkeit siehst du direkt beim jeweiligen Anbieter – maßgeblich ist
              immer der Preis im Shop.
            </p>
            <nav className="footer-nav" aria-label="Weitere Seiten">
              <a href="/transparenz">Wie wir auswählen</a>
              <a href="/impressum">Impressum</a>
              <a href="/datenschutz">Datenschutz</a>
            </nav>
            <p className="copyright">© {new Date().getFullYear()} DealAdler.de</p>
          </div>
        </footer>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </body>
    </html>
  );
}
