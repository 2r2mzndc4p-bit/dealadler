import { guides } from '../../lib/content';

export const metadata = {
  title: 'Ratgeber',
  description:
    'Kaufberatung ohne Punktetabellen: was im Alltag zählt, was Hersteller betonen und was davon übrig bleibt.',
  alternates: { canonical: '/ratgeber' },
};

export default function RatgeberIndex() {
  return (
    <div>
      <section className="hero">
        <p className="hero-eyebrow">Kaufberatung</p>
        <h1>Ratgeber</h1>
        <p className="hero-meta">
          Keine Punktetabellen, keine Testsieger-Logos. Nur die Punkte, die nach vier Wochen
          Benutzung noch eine Rolle spielen.
        </p>
      </section>

      <ul className="guide-list">
        {guides.map((guide) => (
          <li key={guide.slug} className="guide-item">
            <span className="guide-category">{guide.category}</span>
            <h2>
              <a href={`/ratgeber/${guide.slug}`}>{guide.title}</a>
            </h2>
            <p>{guide.teaser}</p>
            <p className="guide-meta">
              {new Date(guide.updated).toLocaleDateString('de-DE')} · {guide.readingMinutes} Min.
              Lesezeit
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
