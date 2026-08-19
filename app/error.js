'use client';

export default function Error({ reset }) {
  return (
    <div className="legal-content">
      <h1>Da ist etwas schiefgelaufen</h1>
      <p>
        Die Seite konnte nicht geladen werden. Ein neuer Versuch hilft meistens; wenn nicht, ist der
        Fehler auf unserer Seite.
      </p>
      <p className="error-actions">
        <button type="button" className="filter-btn" onClick={() => reset()}>
          Erneut laden
        </button>
        <a href="/" className="filter-btn">Zur Startseite</a>
      </p>
    </div>
  );
}
