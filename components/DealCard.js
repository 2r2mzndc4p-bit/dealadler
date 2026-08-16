export default function DealCard({ deal }) {
  const hasDiscount = deal.oldPrice && deal.oldPrice > deal.price;
  const discount = hasDiscount
    ? Math.round(((deal.oldPrice - deal.price) / deal.oldPrice) * 100)
    : null;

  return (
    <div className="deal-card">
      <div style={{ position: 'relative' }}>
        <img src={deal.image} alt={deal.title} className="deal-image" />
      </div>
      <div className="deal-content">
        {deal.category && <span className="deal-category">{deal.category}</span>}
        <h3 className="deal-title">{deal.title}</h3>
        {deal.description && <p className="deal-description">{deal.description}</p>}
        <div className="price-box">
          <span className="current-price">{deal.price.toFixed(2)} €</span>
          {deal.oldPrice && <span className="old-price">{deal.oldPrice.toFixed(2)} €</span>}
          {hasDiscount && <span className="discount-badge">-{discount}%</span>}
        </div>
        <a href={deal.affiliateLink} target="_blank" rel="noopener noreferrer" className="deal-link">
          Zum Angebot →
        </a>
      </div>
    </div>
  );
}
