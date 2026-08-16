const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'scraper-output.json');
const outputFile = path.join(__dirname, 'scraper-output-fixed.json');

// Datei einlesen
let content = fs.readFileSync(inputFile, 'utf8');

// Entferne führende/abschließende Klammern/Kommas
content = content.trim();

// Wenn die Datei mit `{` beginnt, aber mehrere Objekte enthält, in ein Array umwandeln
if (content.startsWith('{')) {
  // Versuche, die Objekte zu splitten (sie sind durch `}{` getrennt)
  const objects = content.split(/\}\s*\{/).map((obj, index, arr) => {
    if (index === 0) return obj + '}';
    if (index === arr.length - 1) return '{' + obj;
    return '{' + obj + '}';
  });
  
  // Prüfen, ob jedes Objekt gültig ist
  const validObjects = objects.filter(obj => {
    try {
      JSON.parse(obj);
      return true;
    } catch {
      return false;
    }
  });
  
  // Als Array speichern
  fs.writeFileSync(outputFile, JSON.stringify(validObjects, null, 2));
  console.log(`✅ ${validObjects.length} Objekte wurden in ${outputFile} gespeichert.`);
} else {
  // Falls es schon ein Array ist, einfach kopieren
  fs.copyFileSync(inputFile, outputFile);
  console.log(`✅ Datei wurde kopiert: ${outputFile}`);
}