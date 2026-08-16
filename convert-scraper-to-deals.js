const fs = require('fs');
const path = require('path');

// Pfade
const inputFile = path.join(__dirname, 'scraper-output.json');
const outputFile = path.join(__dirname, 'data', 'deals.json');

// Scraper-Daten einlesen
const rawData = fs.readFileSync(inputFile, 'utf8');
const products = JSON.parse(rawData);

// In dein Format konvertieren
const deals = products.map((product, index) => ({
  id: index + 1,
  title: product.title,
  category: product.category || 'Elektronik',
  price: product.price,
  oldPrice: null,
  image: product.image,
  affiliateLink: product.url.replace('DEIN_TAG', 'klarblickhome-21'),
  description: product.title.substring(0, 120) + '...',
  rating: product.rating,
  reviewCount: product.reviewCount,
  asin: product.asin
}));

// Als JSON speichern
fs.writeFileSync(outputFile, JSON.stringify(deals, null, 2));
console.log(`✅ ${deals.length} Deals wurden in ${outputFile} gespeichert.`);