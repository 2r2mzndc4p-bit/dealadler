import Image from 'next/image';
import { discountPercent } from '../lib/rules';
import { providerLabel } from '../lib/site';

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });

export default function DealCard({ deal, priority = false }) {
  const showPrice = deal.showPrice === true;
  const discount = showPrice ? discountPercent(deal) : 0;

  return (
    <article className="deal-card">
      <div className="deal-image-wrap">
        {deal.image ? (
          <Image
            src={deal.image}
            alt={deal.title}
            width={280}
            height={200}
            className="deal-image"
            sizes="(max-width: 640px) 100vw, 280px"
            priority={priority}
          />
        ) : (
          <div className="deal-image deal-image--placeholder" aria-hidden="true">🦅</div>
        )}
        {discount > 0 && <span className="discount-badge">−{discount}%</span>}
      </div>

      <div className="deal-content">
        <div className="deal-tags">
          <span className="deal-category">{deal.category || 'Allgemein'}</span>
          <span className="deal-provider">{providerLabel(deal.provider)}</span>
        </div>
        <h3 className="deal-title">{deal.title}</h3>
        {deal.description && <p className="deal-description">{deal.description}</p>}

        <div className="price-box">
          {showPrice ? (
            <>
              <span className="current-price">{euro.format(deal.price)}</span>
              {discount > 0 && (
                <span className="old-price">
                  <span className="visually-hidden">Vorher: </span>
                  {euro.format(deal.oldPrice)}
                </span>
              )}
            </>
          ) : (
            <span className="price-unknown">Preis bei {providerLabel(deal.provider)} ansehen</span>
          )}
        </div>

        <a
          href={deal.affiliateLink}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="deal-link"
        >
          Bei {providerLabel(deal.provider)} ansehen
          <span className="visually-hidden"> – {deal.title} (Werbelink, öffnet neues Fenster)</span>
          <span aria-hidden="true"> →</span>
        </a>
      </div>
    </article>
  );
}
