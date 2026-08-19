/**
 * Legt aus einer Produkt-URL (amazon.de oder ebay.de) einen Eintrag in
 * deals.source.json an. Aufruf: npm run add -- "<URL>"
 *
 * Das Skript zieht nur die Kennung aus der URL. Titel, Beschreibung und Bild-URL
 * trägst du danach von Hand ein.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SOURCE = path.join(ROOT, 'data', 'deals.source.json');
const input = process.argv[2];

if (!input) {
  console.error('Aufruf: npm run add -- "<amazon.de- oder ebay.de-URL>"');
  process.exit(1);
}

const ASIN_PATTERN = /^[A-Z0-9]{10}$/;
const EBAY_ITEM_PATTERN = /^\d{9,15}$/;

function erkenne(value) {
  const roh = value.trim();

  // Reine Kennung ohne URL
  if (ASIN_PATTERN.test(roh.toUpperCase()) && /[A-Z]/i.test(roh)) {
    return { provider: 'amazon', itemId: roh.toUpperCase() };
  }
  if (EBAY_ITEM_PATTERN.test(roh)) {
    return { provider: 'ebay', itemId: roh };
  }

  let host = null;
  try {
    host = new URL(roh).hostname;
  } catch {
    return null;
  }

  if (host.endsWith('amazon.de')) {
    const hit = roh.match(/\/dp\/([A-Z0-9]{10})/i) || roh.match(/\/gp\/product\/([A-Z0-9]{10})/i);
    return hit ? { provider: 'amazon', itemId: hit[1].toUpperCase() } : null;
  }
  if (host.endsWith('ebay.de')) {
    const hit = roh.match(/\/itm\/(?:[^/]*\/)?(\d{9,15})/);
    return hit ? { provider: 'ebay', itemId: hit[1] } : null;
  }
  if (host.includes('amazon.') || host.includes('ebay.')) {
    console.error(`Abbruch: ${host} ist der falsche Marktplatz. Kennungen gelten pro Marktplatz – nutze amazon.de oder ebay.de.`);
    process.exit(1);
  }
  return null;
}

const treffer = erkenne(input);
if (!treffer) {
  console.error(`Keine Kennung in "${input}" erkannt. Erwartet wird eine amazon.de-/dp/-URL, eine ebay.de-/itm/-URL, eine ASIN oder eine eBay-Artikelnummer.`);
  process.exit(1);
}

const { provider, itemId } = treffer;
const source = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));

const vorhanden = source.items.some(
  (item) => (item.provider || 'amazon') === provider && (item.asin || item.itemId) === itemId
);
if (vorhanden) {
  console.error(`Abbruch: ${provider} ${itemId} steht bereits in deals.source.json.`);
  process.exit(1);
}

const gestrichen = (source._gestrichen || []).find((entry) => entry.us_asin === itemId);
if (gestrichen) {
  console.error(`Abbruch: ${itemId} wurde bewusst gestrichen – ${gestrichen.grund}`);
  process.exit(1);
}

const eintrag = {
  status: 'entwurf',
  provider,
  title: '',
  category: '',
  description: '',
  image: null,
  addedAt: new Date().toISOString().slice(0, 10),
  quelle: 'manuell ergänzt',
};
if (provider === 'amazon') eintrag.asin = itemId;
else eintrag.itemId = itemId;

source.items.push(eintrag);
fs.writeFileSync(SOURCE, `${JSON.stringify(source, null, 2)}\n`);

console.log(`${provider} ${itemId} als Entwurf angelegt.

Noch zu ergänzen in data/deals.source.json:
  title        kurzer, eigener Titel
  category     z. B. Küche, Reinigung
  description  eigene Einordnung in ein bis zwei Sätzen
  image        Bild-URL von der Produktseite
  status       auf "ready" setzen

Danach: npm run deals && npm run check`);
