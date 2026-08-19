import { affiliateLink, providerLabel } from '../lib/site';

/**
 * Inline-Werbelink im Text. Kennzeichnung und rel-Attribute sitzen zentral hier,
 * damit kein Link ohne sponsored-Markierung entsteht.
 *
 * customId erlaubt eine feinere Auswertung als die Kampagne allein, z. B. pro Beitrag.
 */
export default function AffiliateLink({ provider = 'amazon', asin, itemId, customId, children }) {
  const id = itemId || asin;

  return (
    <a
      href={affiliateLink({ provider, itemId: id, placement: 'guide', customId })}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className="inline-affiliate"
    >
      {children}
      <span className="affiliate-marker" aria-hidden="true">*</span>
      <span className="visually-hidden"> (Werbelink zu {providerLabel(provider)})</span>
    </a>
  );
}
