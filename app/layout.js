import './globals.css';

export const metadata = {
  title: 'DealAdler.de - Tägliche Schnäppchen & Deals',
  description: 'Entdecke die besten Angebote zu Elektronik, Haushalt, Baumarkt und mehr. Täglich neue Deals von Top-Marken wie Amazon, Philips und Bosch.',
  keywords: 'Deals, Schnäppchen, Angebote, Elektronik, Haushalt, Amazon, Günstig kaufen',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>
        <header className="header">
          <div className="container">
            <h1 className="logo">🦅 DealAdler</h1>
            <p className="slogan">Täglich die besten Schnäppchen</p>
          </div>
        </header>
        <main className="container main">
          {children}
        </main>
        <footer className="footer">
          <div className="container">
            <p>© 2025 DealAdler.de - Alle Preise und Angebote ohne Gewähr.</p>
            <p>
              <a href="/impressum">Impressum</a> | <a href="/datenschutz">Datenschutz</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
