import deals from '../data/deals.json';
import DealCard from '../components/DealCard';

export default function HomePage() {
  return (
    <section>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>
        🔥 Heißeste Deals der Woche
      </h2>
      <div className="deal-grid">
        {deals.map((deal) => (
          <DealCard key={deal.id} deal={deal} />
        ))}
      </div>
    </section>
  );
}
