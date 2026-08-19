/**
 * Prüft Daten, Struktur und Rechtsseiten, bevor gebaut wird.
 * Aufruf: npm run check  (läuft automatisch als prebuild)
 * Umgehen: SKIP_VALIDATION=1 npm run build
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const config = require(path.join(ROOT, 'site.config.json'));

const errors = [];
const warnings = [];

const ASIN_PATTERN = /^[A-Z0-9]{10}$/;
const EBAY_ITEM_PATTERN = /^\d{9,15}$/;
const SHOW_PRICES = process.env.NEXT_PUBLIC_SHOW_PRICES === 'true';
const MAX_PRICE_AGE_MS = config.prices.maxAgeHours * 60 * 60 * 1000;

// ---------------------------------------------------------------- Tracking-IDs
const alleTrackingIds = new Set();

Object.entries(config.providers).forEach(([name, entry]) => {
  const ids = [entry.default, ...Object.values(entry.placements || {})];
  ids.forEach((id) => {
    if (!id) errors.push(`${entry.label}: eine Tracking-Kennung in site.config.json ist leer.`);
    else alleTrackingIds.add(String(id));
  });

  if (name === 'amazon') {
    ids.filter(Boolean).forEach((id) => {
      if (!String(id).endsWith(entry.tagSuffix)) {
        errors.push(`${entry.label}: Tag "${id}" endet nicht auf ${entry.tagSuffix} und gehört damit nicht zu ${entry.host}.`);
      }
    });
  }

  if (name === 'ebay') {
    if (!entry.rotationId) {
      errors.push('eBay: Rotation ID (mkrid) fehlt. Ohne sie wird kein Klick zugeordnet.');
    } else if (!/^[\d-]+$/.test(entry.rotationId)) {
      errors.push(`eBay: Rotation ID "${entry.rotationId}" sieht nicht wie eine EPN-Rotation-ID aus.`);
    }
    ids.filter(Boolean).forEach((id) => {
      if (!/^\d{10}$/.test(String(id))) {
        errors.push(`eBay: Campaign ID "${id}" ist nicht 10-stellig numerisch.`);
      }
    });
  }

  const platzierungen = Object.values(entry.placements || {});
  if (platzierungen.length > 1 && new Set(platzierungen).size === 1) {
    warnings.push(
      `${entry.label}: alle Platzierungen nutzen dieselbe Tracking-Kennung. Die Berichte können dann nicht zeigen, ob Produktkarten oder Ratgeber verkaufen.`
    );
  }
});

// --------------------------------------------------------------------- Produkte
let deals = [];
try {
  deals = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'deals.json'), 'utf8'));
} catch (error) {
  errors.push(`data/deals.json nicht lesbar: ${error.message}`);
}

const bekannteAsins = new Set();

if (Array.isArray(deals)) {
  if (deals.length === 0) errors.push('data/deals.json ist leer.');

  deals.forEach((deal, index) => {
    const label = deal.asin || deal.title || `#${index}`;

    const provider = deal.provider || 'amazon';
    const providerConfig = config.providers[provider];

    if (!deal.title) errors.push(`${label}: Titel fehlt.`);
    if (!providerConfig) {
      errors.push(`${label}: unbekannter Anbieter "${provider}".`);
      return;
    }

    const kennung = deal.itemId || deal.asin;
    const pattern = provider === 'ebay' ? EBAY_ITEM_PATTERN : ASIN_PATTERN;
    if (!kennung || !pattern.test(kennung)) {
      errors.push(`${label}: Kennung "${kennung}" passt nicht zu ${providerConfig.label}.`);
    }
    const schluessel = `${provider}:${kennung}`;
    if (bekannteAsins.has(schluessel)) errors.push(`${label}: Produkt doppelt (${schluessel}).`);
    bekannteAsins.add(schluessel);
    if (provider === 'amazon' && kennung) bekannteAsins.add(kennung);

    if (!deal.affiliateLink) {
      errors.push(`${label}: Partner-Link fehlt.`);
    } else {
      let url = null;
      try {
        url = new URL(deal.affiliateLink);
      } catch {
        errors.push(`${label}: Partner-Link ist keine gültige URL.`);
      }
      if (url) {
        if (url.hostname !== providerConfig.host) {
          errors.push(`${label}: Link zeigt auf ${url.hostname}, erwartet ${providerConfig.host}.`);
        }

        if (provider === 'amazon') {
          const linkTag = url.searchParams.get('tag');
          if (!linkTag) errors.push(`${label}: tag-Parameter fehlt – kein Tracking, keine Provision.`);
          else if (!alleTrackingIds.has(linkTag)) {
            errors.push(`${label}: Tag "${linkTag}" steht nicht in site.config.json.`);
          }
        }

        if (provider === 'ebay') {
          const campid = url.searchParams.get('campid');
          const mkrid = url.searchParams.get('mkrid');
          if (!campid) errors.push(`${label}: campid fehlt – kein Tracking, keine Provision.`);
          else if (!alleTrackingIds.has(campid)) {
            errors.push(`${label}: Campaign ID "${campid}" steht nicht in site.config.json.`);
          }
          if (!mkrid) errors.push(`${label}: mkrid fehlt – der Klick wird keinem Marktplatz zugeordnet.`);
          else if (mkrid !== providerConfig.rotationId) {
            errors.push(`${label}: mkrid "${mkrid}" weicht von der konfigurierten Rotation ID ab.`);
          }
          if (!url.searchParams.get('mkevt')) errors.push(`${label}: mkevt fehlt.`);
          if (!url.searchParams.get('mkcid')) errors.push(`${label}: mkcid fehlt.`);
        }

        if (kennung && !url.pathname.includes(kennung)) {
          warnings.push(`${label}: Kennung steht nicht im Link-Pfad.`);
        }
      }
    }

    if (typeof deal.price === 'number' && deal.price > 0) {
      if (deal.priceSource !== config.prices.allowedSource) {
        errors.push(`${label}: Preis vorhanden, aber priceSource ist "${deal.priceSource}". Erlaubt ist nur "${config.prices.allowedSource}".`);
      }
      if (!deal.fetchedAt) {
        errors.push(`${label}: Preis ohne fetchedAt – Alter nicht prüfbar.`);
      } else {
        const age = Date.now() - new Date(deal.fetchedAt).getTime();
        if (!Number.isFinite(age)) errors.push(`${label}: fetchedAt ist kein gültiges Datum.`);
        else if (age > MAX_PRICE_AGE_MS) {
          errors.push(`${label}: Preis ist älter als ${config.prices.maxAgeHours} h.`);
        }
      }
      if (typeof deal.oldPrice === 'number' && deal.oldPrice <= deal.price) {
        warnings.push(`${label}: oldPrice ist nicht höher als price – kein Rabatt.`);
      }
    } else if (SHOW_PRICES) {
      warnings.push(`${label}: Preisanzeige ist aktiv, aber es liegt kein Preis vor.`);
    }

    ['rating', 'reviewCount'].forEach((feld) => {
      if (deal[feld]) {
        errors.push(`${label}: Feld ${feld} ist gefüllt. Bewertungen sind Produktwerbungsinhalte und dürfen nur aus der API kommen.`);
      }
    });

    if (!deal.image) warnings.push(`${label}: kein Bild, Platzhalter wird angezeigt.`);
    if (!deal.description) warnings.push(`${label}: keine Beschreibung.`);
  });
}

// ---------------------------------------------------------- Ratgeber-Struktur
const contentFile = path.join(ROOT, 'lib', 'content.js');
const contentSource = fs.existsSync(contentFile) ? fs.readFileSync(contentFile, 'utf8') : '';
const slugs = [...contentSource.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1]);

if (slugs.length === 0) errors.push('lib/content.js enthält keinen Ratgeber-Slug.');

slugs.forEach((slug) => {
  if (!fs.existsSync(path.join(ROOT, 'app', 'ratgeber', slug, 'page.js'))) {
    errors.push(`Ratgeber "${slug}" steht in lib/content.js, aber app/ratgeber/${slug}/page.js fehlt – Sitemap und Navigation würden auf einen 404 zeigen.`);
  }
});

const ratgeberDir = path.join(ROOT, 'app', 'ratgeber');
if (fs.existsSync(ratgeberDir)) {
  fs.readdirSync(ratgeberDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .forEach((entry) => {
      if (!slugs.includes(entry.name)) {
        warnings.push(`app/ratgeber/${entry.name} existiert, steht aber nicht in lib/content.js – die Seite wird nicht verlinkt und nicht in der Sitemap geführt.`);
      }
    });
}

// ------------------------------- Inline-Werbelinks und Preisangaben im Text
function sammleDateien(dir, treffer = []) {
  if (!fs.existsSync(dir)) return treffer;
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) sammleDateien(p, treffer);
    else if (/\.(js|jsx)$/.test(entry.name)) treffer.push(p);
  });
  return treffer;
}

sammleDateien(path.join(ROOT, 'app')).forEach((file) => {
  const src = fs.readFileSync(file, 'utf8');
  const relative = path.relative(ROOT, file).split(path.sep).join('/');

  [...src.matchAll(/(asin|itemId)="([^"]+)"/g)].forEach((match) => {
    const kennung = match[2];
    const istEbay = EBAY_ITEM_PATTERN.test(kennung);
    if (!ASIN_PATTERN.test(kennung) && !istEbay) {
      errors.push(`${relative}: ungültige Produktkennung "${kennung}" in einem Inline-Link.`);
      return;
    }
    const bekannt = bekannteAsins.has(kennung) || bekannteAsins.has(`ebay:${kennung}`) || bekannteAsins.has(`amazon:${kennung}`);
    if (bekannteAsins.size > 0 && !bekannt) {
      errors.push(`${relative}: verlinkt ${kennung}, das nicht in data/deals.json steht. Entweder Produkt aufnehmen oder Link entfernen – gestrichene Produkte sind oft nicht mehr verfügbar.`);
    }
  });

  if (relative.startsWith('app/ratgeber') || relative.startsWith('app/transparenz')) {
    const preisTreffer = src.match(/\d+[.,]?\d*\s*(€|Euro)\b/g);
    if (preisTreffer) {
      errors.push(`${relative}: enthält eine Preisangabe (${preisTreffer[0]}). Preise dürfen nur aus der API kommen.`);
    }
  }

  [...src.matchAll(/<a[^>]*(amazon\.de|ebay\.de)[^>]*>/gs)].forEach((match) => {
    if (!/sponsored/.test(match[0])) {
      errors.push(`${relative}: Partnerlink zu ${match[1]} ohne rel="sponsored".`);
    }
  });
});

// ------------------------------------------- Interne Links gegen echte Routen
const routes = new Set(['/']);
(function sammleRouten(dir, prefix) {
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .forEach((entry) => {
      const p = path.join(dir, entry.name);
      const route = `${prefix}/${entry.name}`;
      if (fs.existsSync(path.join(p, 'page.js'))) routes.add(route);
      sammleRouten(p, route);
    });
})(path.join(ROOT, 'app'), '');

sammleDateien(path.join(ROOT, 'app')).forEach((file) => {
  const src = fs.readFileSync(file, 'utf8');
  const relative = path.relative(ROOT, file).split(path.sep).join('/');

  [...src.matchAll(/href="(\/[^"#]*)"/g)].forEach((match) => {
    const ziel = match[1];
    if (!routes.has(ziel) && !ziel.startsWith('/sitemap')) {
      errors.push(`${relative}: interner Link auf ${ziel}, für den es keine Route gibt.`);
    }
  });
});

// ------------------------------------------------- next/image erlaubte Hosts
const nextConfigSource = fs.readFileSync(path.join(ROOT, 'next.config.mjs'), 'utf8');
const erlaubteBildHosts = new Set(
  [...nextConfigSource.matchAll(/hostname:\s*'([^']+)'/g)].map((match) => match[1])
);

function pruefeBildHost(url, quelle) {
  if (!url) return;
  try {
    const hostname = new URL(url).hostname;
    if (!erlaubteBildHosts.has(hostname)) {
      errors.push(`${quelle}: Bild-Host "${hostname}" fehlt in next.config.mjs (remotePatterns) – next/image würde das Bild ablehnen.`);
    }
  } catch {
    errors.push(`${quelle}: Bild-URL "${url}" ist keine gültige URL.`);
  }
}

if (Array.isArray(deals)) {
  deals.forEach((deal) => pruefeBildHost(deal.image, deal.asin || deal.itemId || deal.title));
}

// ------------------------------------------------------------- eBay-Events
const eventsFile = path.join(ROOT, 'data', 'ebay-events.json');
let events = [];
if (fs.existsSync(eventsFile)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(eventsFile, 'utf8'));
    events = Array.isArray(parsed.items) ? parsed.items : [];
  } catch (error) {
    errors.push(`data/ebay-events.json nicht lesbar: ${error.message}`);
  }
} else {
  warnings.push('data/ebay-events.json fehlt – keine eBay-Aktionsfläche auf der Startseite.');
}

const ebayConfig = config.providers.ebay;
const eventIds = new Set();
const nowMs = Date.now();
const SIEBEN_TAGE_MS = 7 * 24 * 60 * 60 * 1000;

events.forEach((event, index) => {
  const label = event.title || `Aktion #${index + 1}`;

  if (!event.id) errors.push(`${label}: id fehlt.`);
  else if (eventIds.has(event.id)) errors.push(`${label}: id "${event.id}" doppelt.`);
  eventIds.add(event.id);

  if (!event.title) errors.push(`Aktion #${index + 1}: Titel fehlt.`);

  if (!event.expiresAt) {
    errors.push(`${label}: expiresAt fehlt – ohne Ablaufdatum keine automatische Ausblendung.`);
  } else {
    const expiry = new Date(event.expiresAt).getTime();
    if (!Number.isFinite(expiry)) {
      errors.push(`${label}: expiresAt "${event.expiresAt}" ist kein gültiges Datum.`);
    } else if (expiry <= nowMs) {
      warnings.push(`${label}: bereits abgelaufen (${event.expiresAt}), wird ausgeblendet. Kann aus der Datei entfernt werden.`);
    } else if (expiry - nowMs < SIEBEN_TAGE_MS) {
      warnings.push(`${label}: läuft in weniger als 7 Tagen ab (${event.expiresAt}).`);
    }
  }

  if (!event.affiliateLink) {
    errors.push(`${label}: affiliateLink fehlt.`);
  } else {
    let url = null;
    try {
      url = new URL(event.affiliateLink);
    } catch {
      errors.push(`${label}: affiliateLink ist keine gültige URL.`);
    }
    if (url) {
      if (url.hostname !== ebayConfig.host) {
        errors.push(`${label}: Link zeigt auf ${url.hostname}, erwartet ${ebayConfig.host}. Beim Kopieren im EPN-Dashboard "eBay DE" als Location wählen.`);
      }
      const campid = url.searchParams.get('campid');
      const mkrid = url.searchParams.get('mkrid');
      if (!campid) errors.push(`${label}: campid fehlt im Link – kein Tracking, keine Provision.`);
      else if (!alleTrackingIds.has(campid)) {
        warnings.push(`${label}: Campaign ID "${campid}" steht nicht in site.config.json – Bericht lässt sich dann nicht zuordnen.`);
      }
      if (!mkrid) {
        errors.push(`${label}: mkrid fehlt im Link – der Klick wird keinem Marktplatz zugeordnet.`);
      } else if (mkrid !== ebayConfig.rotationId) {
        errors.push(`${label}: mkrid "${mkrid}" weicht von der konfigurierten Rotation ID ab. Vermutlich wurde der Link nicht mit Location "eBay DE" erzeugt.`);
      }
    }
  }
});

// -------------------------------------------------------------- Rechtsseiten
const genutzteProvider = new Set(
  (Array.isArray(deals) ? deals : []).map((deal) => deal.provider || 'amazon')
);
if (events.length > 0) genutzteProvider.add('ebay');

[
  ['app/impressum/page.js', 'Impressum'],
  ['app/datenschutz/page.js', 'Datenschutzerklärung'],
].forEach(([relative, label]) => {
  const file = path.join(ROOT, relative);
  if (!fs.existsSync(file)) {
    errors.push(`${label}: Datei ${relative} fehlt.`);
    return;
  }
  const content = fs.readFileSync(file, 'utf8');

  const placeholders = content.match(/\[[^\]\n]{3,60}\]/g) || [];
  if (placeholders.length > 0) {
    errors.push(`${label}: ${placeholders.length} Platzhalter noch offen (${placeholders.slice(0, 3).join(', ')}…). Pflichtangaben nach § 5 DDG.`);
  }

  [['TMG', 'DDG'], ['TTDSG', 'TDDDG']].forEach(([alt, neu]) => {
    if (new RegExp(`\\b${alt}\\b`).test(content)) {
      errors.push(`${label}: verweist auf ${alt} – seit 14.05.2024 ersetzt durch ${neu}.`);
    }
  });

  if (!/mailto:/.test(content)) {
    errors.push(`${label}: keine E-Mail-Adresse verlinkt (§ 5 DDG verlangt eine schnelle Kontaktmöglichkeit).`);
  }

  // Jeder tatsächlich genutzte Anbieter muss in Impressum und Datenschutz stehen.
  genutzteProvider.forEach((provider) => {
    const eintrag = config.providers[provider];
    // Bewusst der Programmname, nicht nur "eBay" – sonst genügt schon ein
    // beiläufiges "ebay.de" im Abschnitt zu externen Links.
    const stichwort = eintrag.disclosureKeyword || eintrag.label;
    if (!content.includes(stichwort)) {
      errors.push(`${label}: "${stichwort}" fehlt, obwohl ${eintrag.label}-Links auf der Seite stehen. Werbehinweis und Datenübermittlung müssen offengelegt werden.`);
    }
  });
});

// -------------------------------------------------------------------- Ausgabe
if (warnings.length > 0) {
  console.log(`Hinweise (${warnings.length}):`);
  warnings.forEach((entry) => console.log(`  · ${entry}`));
  console.log('');
}

if (errors.length > 0) {
  console.error(`Build gestoppt – ${errors.length} Fehler:`);
  errors.forEach((entry) => console.error(`  ✗ ${entry}`));
  console.error('\nUmgehen (nur lokal): SKIP_VALIDATION=1 npm run build');
  process.exit(1);
}

console.log(
  `Prüfung bestanden: ${deals.length} Produkte (${[...genutzteProvider].join(', ')}), ${slugs.length} Ratgeber, ${events.length} eBay-Aktionen.`
);
