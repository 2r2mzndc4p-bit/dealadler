/**
 * Reine Regel-Funktionen ohne Konfiguration und ohne Umgebungsvariablen.
 * Bewusst frei von Imports, damit sie im Next-Bundle und direkt in Node-Tests laufen.
 */

export const ASIN_PATTERN = /^[A-Z0-9]{10}$/;
export const EBAY_ITEM_PATTERN = /^\d{9,15}$/;

/**
 * Darf ein gespeicherter Preis angezeigt werden?
 * Amazon erlaubt Preisangaben nur aus der API und nur maximal 24 h alt.
 */
export function mayShowPrice(deal, { enabled, now = Date.now(), maxAgeHours = 24, allowedSource = 'creators-api' } = {}) {
  if (!enabled) return false;
  if (!deal || typeof deal.price !== 'number' || deal.price <= 0) return false;
  if (deal.priceSource !== allowedSource) return false;
  if (!deal.fetchedAt) return false;

  const ageHours = (now - new Date(deal.fetchedAt).getTime()) / 3_600_000;
  return Number.isFinite(ageHours) && ageHours >= 0 && ageHours <= maxAgeHours;
}

/** Amazon-Partnerlink. Wirft, wenn ASIN oder Tag nicht plausibel sind. */
export function buildAmazonLink({ base, tag }, asin) {
  if (!ASIN_PATTERN.test(String(asin))) throw new Error(`Ungültige ASIN: ${asin}`);
  if (!tag) throw new Error('Amazon-Tag fehlt – ohne Tag gibt es keine Provision.');
  return `${base}/dp/${asin}?tag=${tag}`;
}

/**
 * eBay-EPN-Tracking-Link.
 * Struktur laut EPN-Doku: {target}&mkevt=&mkcid=&mkrid=&campid=&toolid=&customid=
 * Ohne campid und mkrid wird kein Klick zugeordnet, deshalb sind beide Pflicht.
 */
export function buildEbayLink(
  { base, rotationId, campaignId, channelId = 1, eventType = 1, toolId = 10001 },
  itemId,
  customId
) {
  if (!EBAY_ITEM_PATTERN.test(String(itemId))) throw new Error(`Ungültige eBay-Artikelnummer: ${itemId}`);
  if (!campaignId) throw new Error('eBay-Campaign-ID fehlt – ohne campid gibt es keine Provision.');
  if (!rotationId) throw new Error('eBay-Rotation-ID fehlt – ohne mkrid wird der Klick nicht zugeordnet.');

  const params = new URLSearchParams({
    mkevt: String(eventType),
    mkcid: String(channelId),
    mkrid: rotationId,
    campid: String(campaignId),
    toolid: String(toolId),
  });
  if (customId) params.set('customid', customId);

  return `${base}/itm/${itemId}?${params.toString()}`;
}

/** Rabatt in Prozent, oder 0 wenn kein belastbarer Streichpreis vorliegt. */
export function discountPercent(deal) {
  if (!deal || typeof deal.price !== 'number' || typeof deal.oldPrice !== 'number') return 0;
  if (deal.oldPrice <= deal.price) return 0;
  return Math.round(((deal.oldPrice - deal.price) / deal.oldPrice) * 100);
}

/**
 * Ist eine eBay-Aktion noch anzeigbar? EPN-Aktionsseiten laufen nach Monaten
 * ab, nicht nach Tagen wie einzelne Angebote - trotzdem nie ungeprüft zeigen.
 */
export function isEventActive(event, now = Date.now()) {
  if (!event || !event.expiresAt) return false;
  const expiry = new Date(event.expiresAt).getTime();
  return Number.isFinite(expiry) && expiry > now;
}

/** Tage bis Ablauf, gerundet nach unten. Negativ, wenn bereits abgelaufen. */
export function daysUntilExpiry(event, now = Date.now()) {
  if (!event || !event.expiresAt) return -Infinity;
  const expiry = new Date(event.expiresAt).getTime();
  if (!Number.isFinite(expiry)) return -Infinity;
  return Math.floor((expiry - now) / (24 * 60 * 60 * 1000));
}
