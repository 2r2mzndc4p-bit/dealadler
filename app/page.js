import rawDeals from '../data/deals.json';
import DealList from '../components/DealList';
import EbayEvents from '../components/EbayEvents';
import { mayShowPrice } from '../lib/site';
import { activeEbayEvents } from '../lib/ebay-events';
import { guides } from '../lib/content';

export const metadata = {
  title: 'Aktuelle Schnäppchen und Rabattaktionen',
  description:
    'Rabattaktionen und ausgewählte Produkte auf einen Blick – kurz eingeordnet statt durchgeschleust. Mit Ratgebern, die vor dem Kauf weiterhelfen.',
};

// Stündlich neu rendern, damit die 24-h-Grenze für Preisangaben nie reißt,
// sobald die Preisanzeige aktiviert wird, und abgelaufene eBay-Aktionen
// zeitnah verschwinden.
export const revalidate = 3600;

export default function HomePage() {
  const now = Date.now();
  const deals = rawDeals.map((deal) => ({ ...deal, showPrice: mayShowPrice(deal, now) }));
  const pricesVisible = deals.some((deal) => deal.showPrice);
  const ebayEvents = activeEbayEvents(now);

  // Beiträge zu vorhandenen Produktkategorien zuerst, danach die übrigen als
  // Auffüllung. So bleiben auch themenoffene Beiträge (z. B. zu Rabattaktionen)
  // sichtbar, statt dauerhaft ausgefiltert zu werden, nur weil dafür kein
  // Produkt im Katalog liegt.
  const categories = new Set(deals.map((deal) => deal.category));
  const passendeGuides = [...guides]
    .sort((a, b) => new Date(b.updated) - new Date(a.updated))
    .sort((a, b) => Number(categories.has(b.category)) - Number(categories.has(a.category)))
    .slice(0, 3);

  return (
    <div>
      <section className="hero">
        <p className="hero-eyebrow">Rabattaktionen und ausgewählte Produkte</p>
        <h1>Schnäppchen auf einen Blick</h1>
        <p className="hero-meta">
          {ebayEvents.length > 0 && (
            <>{ebayEvents.length} {ebayEvents.length === 1 ? 'aktuelle Aktion' : 'aktuelle Aktionen'} · </>
          )}
          {deals.length} {deals.length === 1 ? 'ausgewähltes Produkt' : 'ausgewählte Produkte'}
          {!pricesVisible && <> · Preise direkt beim Anbieter</>}
        </p>
      </section>

      <EbayEvents events={ebayEvents} />

      <section className="section-heading">
        <h2>Ausgewählte Produkte</h2>
      </section>
      <DealList deals={deals} pricesVisible={pricesVisible} />

      {passendeGuides.length > 0 && (
        <section className="guide-teaser">
          <h2>Vor dem Kauf</h2>
          <p className="guide-teaser-intro">
            Welches Gerät zu dir passt, hängt an wenigen Punkten. Die stehen hier:
          </p>
          <ul className="guide-teaser-list">
            {passendeGuides.map((guide) => (
              <li key={guide.slug}>
                <a href={`/ratgeber/${guide.slug}`}>{guide.title}</a>
                <span className="guide-teaser-meta"> · {guide.readingMinutes} Min.</span>
              </li>
            ))}
          </ul>
          <p>
            <a href="/ratgeber" className="text-link">Alle Ratgeber ansehen →</a>
          </p>
        </section>
      )}
    </div>
  );
}
