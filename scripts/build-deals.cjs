/**
 * Baut data/deals.json aus data/deals.source.json.
 * Aufruf: npm run deals
 *
 * Preise und Bewertungen werden bewusst NICHT verarbeitet: beides sind
 * Produktwerbungsinhalte, die nur aus der Anbieter-API kommen dürfen und
 * maximal 24 h alt sein dürfen (siehe COMPLIANCE.md).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const config = require(path.join(ROOT, 'site.config.json'));
const SOURCE = path.join(ROOT, 'data', 'deals.source.json');
const OUTPUT = path.join(ROOT, 'data', 'deals.json');

const ASIN_PATTERN = /^[A-Z0-9]{10}$/;
const EBAY_ITEM_PATTERN = /^\d{9,15}$/;
const VERBOTENE_FELDER = ['price', 'oldPrice', 'rating', 'reviewCount'];

const clean = (text = '') =>
  String(text).replace(/[\u0000-\u001F\u007F-\u009F]/g, '').replace(/\s+/g, ' ').trim();

function trackingId(provider, placement = 'card') {
  const entry = config.providers[provider];
  return entry.placements[placement] || entry.default;
}

function baueLink(provider, itemId) {
  const entry = config.providers[provider];

  if (provider === 'amazon') {
    return `${entry.base}/dp/${itemId}?tag=${trackingId(provider)}`;
  }
  if (provider === 'ebay') {
    const params = new URLSearchParams({
      mkevt: String(entry.eventType),
      mkcid: String(entry.channelId),
      mkrid: entry.rotationId,
      campid: String(trackingId(provider)),
      toolid: String(entry.toolId),
    });
    return `${entry.base}/itm/${itemId}?${params.toString()}`;
  }
  throw new Error(`Kein Link-Bau für Anbieter ${provider}`);
}

// Tracking-Kennungen vorab prüfen, damit nicht stillschweigend Links ohne
// Provision entstehen.
Object.entries(config.providers).forEach(([name, entry]) => {
  if (name === 'amazon' && !trackingId(name).endsWith(entry.tagSuffix)) {
    console.error(`Abbruch: Amazon-Tag "${trackingId(name)}" passt nicht zu ${entry.host}.`);
    process.exit(1);
  }
  if (name === 'ebay' && !entry.rotationId) {
    console.error('Abbruch: eBay-Rotation-ID fehlt in site.config.json.');
    process.exit(1);
  }
});

let source;
try {
  source = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
} catch (error) {
  console.error(`Abbruch: ${SOURCE} nicht lesbar (${error.message}).`);
  process.exit(1);
}

const items = Array.isArray(source.items) ? source.items : [];
if (items.length === 0) {
  console.error('Abbruch: keine Einträge in deals.source.json.');
  process.exit(1);
}

const deals = [];
const todo = [];
const seen = new Set();

items.forEach((item, index) => {
  const label = clean(item.title) || `Eintrag #${index + 1}`;
  const provider = item.provider || 'amazon';

  const verboten = VERBOTENE_FELDER.filter((feld) => feld in item);
  if (verboten.length > 0) {
    console.error(`Abbruch: ${label} enthält ${verboten.join(', ')}. Diese Werte dürfen nur aus der Anbieter-API kommen.`);
    process.exit(1);
  }

  if (!config.providers[provider]) {
    console.error(`Abbruch: ${label} nennt unbekannten Anbieter "${provider}".`);
    process.exit(1);
  }

  if (item.status !== 'ready') {
    todo.push(`${label} – ${item.todo || `Status ist "${item.status}"`}`);
    return;
  }

  const itemId = item.asin || item.itemId;
  const pattern = provider === 'ebay' ? EBAY_ITEM_PATTERN : ASIN_PATTERN;
  if (!itemId || !pattern.test(itemId)) {
    todo.push(`${label} – Kennung fehlt oder passt nicht zu ${provider} ("${itemId}")`);
    return;
  }

  const key = `${provider}:${itemId}`;
  if (seen.has(key)) {
    todo.push(`${label} – doppelt (${key}), übersprungen`);
    return;
  }
  seen.add(key);

  deals.push({
    id: key,
    provider,
    itemId,
    asin: provider === 'amazon' ? itemId : null,
    title: clean(item.title),
    category: clean(item.category) || 'Allgemein',
    description: clean(item.description),
    image: item.image || null,
    affiliateLink: baueLink(provider, itemId),
    price: null,
    oldPrice: null,
    priceSource: null,
    fetchedAt: null,
    addedAt: item.addedAt || null,
  });
});

fs.writeFileSync(OUTPUT, `${JSON.stringify(deals, null, 2)}\n`);

const nachAnbieter = deals.reduce((acc, deal) => {
  acc[deal.provider] = (acc[deal.provider] || 0) + 1;
  return acc;
}, {});
console.log(
  `${deals.length} Produkte geschrieben (${Object.entries(nachAnbieter).map(([k, v]) => `${k}: ${v}`).join(', ')})`
);

const ohneBild = deals.filter((deal) => !deal.image);
if (ohneBild.length > 0) {
  console.log(`\n${ohneBild.length} ohne Bild – Platzhalter wird angezeigt:`);
  ohneBild.forEach((deal) => console.log(`  ${deal.id}  ${deal.title}`));
}
if (todo.length > 0) {
  console.log(`\n${todo.length} Einträge offen:`);
  todo.forEach((entry) => console.log(`  · ${entry}`));
}
if (deals.length === 0) {
  console.error('\nAbbruch: kein einziges Produkt mit Status "ready".');
  process.exit(1);
}
