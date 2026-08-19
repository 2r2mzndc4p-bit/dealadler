/**
 * Zeigt aktive eBay-Aktionen (Kategorie-/Eventseiten aus dem EPN-Dashboard).
 * Erhält bereits gefilterte, aktive Events - blendet nichts selbst aus.
 */
export default function EbayEvents({ events }) {
  if (events.length === 0) return null;

  return (
    <section className="ebay-events" aria-label="Aktuelle Rabattaktionen">
      <h2>Aktuelle Rabattaktionen</h2>
      <p className="ebay-events-intro">
        Zeitlich befristete Rabattaktionen bei eBay – Einzelpreise siehst du direkt im Angebot.
      </p>

      <ul className="ebay-events-list">
        {events.map((event) => (
          <li key={event.id} className="ebay-event-card">
            <div className="ebay-event-body">
              <h3>{event.title}</h3>
              {event.description && <p>{event.description}</p>}
              <p className="ebay-event-expiry">
                {event.daysLeft <= 3
                  ? `Läuft in ${event.daysLeft <= 0 ? 'Kürze' : `${event.daysLeft} Tagen`} ab`
                  : `Gültig bis ${new Date(event.expiresAt).toLocaleDateString('de-DE')}`}
              </p>
            </div>
            <a
              href={event.affiliateLink}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="deal-link ebay-event-link"
            >
              Zur Aktion
              <span className="visually-hidden"> bei eBay: {event.title} (Werbelink, öffnet neues Fenster)</span>
              <span aria-hidden="true"> →</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="disclosure">
        Werbelinks zu eBay. Kaufst du darüber, erhalten wir eine Provision, ohne dass sich der
        Preis für dich ändert.
      </p>
    </section>
  );
}
