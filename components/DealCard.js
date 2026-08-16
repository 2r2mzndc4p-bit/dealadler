export default function DealCard({ deal }) {
  const discount = deal.oldPrice
    ? Math.round(((deal.oldPrice - deal.price) / deal.oldPrice) * 100)
    : 0;

  return (
    <div className="deal-card">
      <img src={deal.image} alt={deal.title} className="deal-image" />
      <div className="deal-content">
        <span className="deal-category">{deal.category || 'Allgemein'}</span>
        <h3 className="deal-title">{deal.title}</h3>
        <p className="deal-description">{deal.description}</p>
        <div className="price-box">
          <span className="current-price">{deal.price.toFixed(2)} €</span>
          {deal.oldPrice && (
            <>
              <span className="old-price">{deal.oldPrice.toFixed(2)} €</span>
              {discount > 0 && (
                <span className="discount-badge">-{discount}%</span>
              )}
            </>
          )}
        </div>
        {deal.rating && (
          <div className="deal-rating">⭐ {deal.rating} ({deal.reviewCount || 0} Bewertungen)</div>
        )}
        <a href={deal.affiliateLink} target="_blank" rel="noopener noreferrer" className="deal-link">
          Zum Angebot →
        </a>
      </div>
    </div>
  );
}
