import rawEvents from '../data/ebay-events.json';
import { isEventActive, daysUntilExpiry } from './rules';

/**
 * Gibt nur aktive eBay-Aktionen zurück, sortiert nach Ablaufdatum (bald
 * ablaufend zuerst). Abgelaufene Einträge werden nie ausgeliefert, statt tote
 * Links auf der Seite zu zeigen.
 */
export function activeEbayEvents(now = Date.now()) {
  const items = Array.isArray(rawEvents.items) ? rawEvents.items : [];

  return items
    .filter((event) => isEventActive(event, now))
    .map((event) => ({ ...event, daysLeft: daysUntilExpiry(event, now) }))
    .sort((a, b) => a.daysLeft - b.daysLeft);
}
