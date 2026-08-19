export const metadata = {
  title: 'Seite nicht gefunden',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="legal-content">
      <h1>Diese Seite gibt es nicht</h1>
      <p>
        Der Link ist entweder veraltet oder enthält einen Tippfehler. Auf der Startseite stehen alle
        aktuellen Funde.
      </p>
      <p>
        <a href="/">Zurück zur Startseite</a>
      </p>
    </div>
  );
}
