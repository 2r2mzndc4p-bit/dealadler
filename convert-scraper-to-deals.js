const fs = require('fs');
const path = require('path');

// Pfade
const inputFile = path.join(__dirname, 'scraper-output.json');
const outputFile = path.join(__dirname, 'data', 'deals.json');

// Scraper-Daten einlesen und validieren
const rawData = fs.readFileSync(inputFile, 'utf8');
let products;

try {
  products = JSON.parse(rawData);
} catch (e) {
  console.error('❌ JSON-Fehler:', e.message);
  console.log('📄 Versuche, die Datei zu reparieren...');
  
  // Fallback: Entferne ungültige Zeichen und versuche erneut
  const cleaned = rawData.replace(/[\u0000-\u001F\u007F-\u009F]/g, '');
  products = JSON.parse(cleaned);
}

// In dein Format konvertieren
const deals = products.map((product, index) => ({
  id: index + 1,
  title: product.title.replace(/[^\x20-\x7E]/g, '').trim(),
  category: 'Allgemein',
  price: product.price || 0,
  oldPrice: null,
  image: product.image,
  affiliateLink: product.url.replace('DEIN_TAG', 'klarblickhome-21'),
  description: product.title.substring(0, 120).replace(/[^\x20-\x7E]/g, '') + '...',
  rating: product.rating || 0,
  reviewCount: product.reviewCount || 0,
  asin: product.asin || ''
}));

// Als JSON speichern
fs.writeFileSync(outputFile, JSON.stringify(deals, null, 2));
console.log(`✅ ${deals.length} Deals wurden in ${outputFile} gespeichert.`);