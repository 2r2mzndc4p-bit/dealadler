import config from '../site.config.json';
import { mayShowPrice as mayShowPriceRule, buildAmazonLink, buildEbayLink } from './rules';

export const SITE_URL = config.siteUrl;
export const PROVIDERS = config.providers;

export const PRICES_ENABLED = process.env.NEXT_PUBLIC_SHOW_PRICES === 'true';

export function providerLabel(provider = 'amazon') {
  return config.providers[provider]?.label || provider;
}

/** Tracking-Kennung je Anbieter und Platzierung, damit die Berichte auswertbar sind. */
export function trackingIdFor(provider = 'amazon', placement = 'card') {
  const entry = config.providers[provider];
  if (!entry) throw new Error(`Unbekannter Anbieter: ${provider}`);
  return entry.placements[placement] || entry.default;
}

/** Baut den Partnerlink für den jeweiligen Anbieter. */
export function affiliateLink({ provider = 'amazon', itemId, placement = 'card', customId }) {
  const entry = config.providers[provider];
  if (!entry) throw new Error(`Unbekannter Anbieter: ${provider}`);

  if (provider === 'amazon') {
    return buildAmazonLink({ base: entry.base, tag: trackingIdFor(provider, placement) }, itemId);
  }
  if (provider === 'ebay') {
    return buildEbayLink(
      {
        base: entry.base,
        rotationId: entry.rotationId,
        campaignId: trackingIdFor(provider, placement),
        channelId: entry.channelId,
        eventType: entry.eventType,
        toolId: entry.toolId,
      },
      itemId,
      customId
    );
  }
  throw new Error(`Kein Link-Bau für Anbieter ${provider} hinterlegt.`);
}

/** Serverseitig aufrufen, damit Server-Render und Hydration nicht auseinanderlaufen. */
export function mayShowPrice(deal, now = Date.now()) {
  return mayShowPriceRule(deal, {
    enabled: PRICES_ENABLED,
    now,
    maxAgeHours: config.prices.maxAgeHours,
    allowedSource: config.prices.allowedSource,
  });
}
