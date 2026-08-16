import deals from '../data/deals.json';
import DealCard from '../components/DealCard';

export default function HomePage() {
  const categories = [...new Set(deals.map(deal => deal.category))];

  return (
    <div className="home">
      <section className="hero">
        <h1>🔥 Heißeste Deals der Woche</h1>
        <p>{deals.length} Deals gefunden – täglich neue Schnäppchen</p>
      </section>
      <div className="category-filter">
        <button className="filter-btn active">Alle</button>
        {categories.map(cat => (
          <button key={cat} className="filter-btn">{cat}</button>
        ))}
      </div>
      <div className="deal-grid">
        {deals.map((deal) => (
          <DealCard key={deal.id} deal={deal} />
        ))}
      </div>
    </div>
  );
}
