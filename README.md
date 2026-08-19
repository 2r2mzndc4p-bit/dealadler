# DealAdler 🦅

DealAdler.de – Schnäppchenseite nach Vorbild mydealz: aktuelle Rabattaktionen plus kuratierte
Produkte mit Kaufberatung. Next.js 14 (App Router), Vercel.

## Struktur

```
site.config.json         Domain, Marketplace, Tracking-IDs, Preisregeln – einzige Quelle
app/
  layout.js              Header, Footer, Metadaten, WebSite-Schema
  page.js                Startseite, entscheidet über Preis-Sichtbarkeit
  ratgeber/              Übersicht + ein Ordner je Beitrag
  transparenz/           Auswahlkriterien und Interessenkonflikt
  impressum/, datenschutz/
  error.js, loading.js, not-found.js
  icon.svg               Favicon
  opengraph-image.js     OG-Bild, zur Laufzeit generiert
  robots.js, sitemap.js
components/
  DealList.jsx           Filter, Suche, Sortierung (Client Component)
  DealCard.jsx           Produktkarte
  AffiliateLink.jsx      Inline-Werbelink mit Kennzeichnung
  EbayEvents.jsx         eBay-Aktions-/Kategorieflächen auf der Startseite
lib/
  rules.js               reine Regel-Funktionen, ohne Config und Env – testbar
  site.js                verbindet Config und Regeln
  content.js             Registry der Ratgeber (Navigation + Sitemap)
  ebay-events.js          lädt und filtert aktive eBay-Aktionen
data/
  deals.source.json      Pflegedatei – hier trägst du Produkte ein
  deals.json             generiert, nicht manuell bearbeiten
scripts/
  add-deal.cjs           npm run add -- "<amazon.de-URL>"
  build-deals.cjs        baut deals.json
  validate.cjs           Prüfung, läuft als prebuild
tests/
  price-rules.test.js    Preisregeln, Link-Bau, Rabattrechnung
```

## Entwicklung

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Produkt aufnehmen

```bash
npm run add -- "https://www.amazon.de/dp/B0XXXXXXXX"
```

Zieht die ASIN, prüft den Marktplatz, weist Duplikate und gestrichene Produkte ab. Danach in
`data/deals.source.json` Titel, Kategorie, Beschreibung und Bild-URL (SiteStripe) ergänzen,
`status` auf `ready` setzen, dann `npm run deals`.

URLs von amazon.com weist das Skript ab – ASINs gelten pro Marktplatz.

## Ratgeber anlegen

1. Eintrag in `lib/content.js` ergänzen
2. Ordner `app/ratgeber/<slug>/page.js` anlegen
3. `npm run check` – prüft, dass Slug und Ordner zusammenpassen und kein Link ins Leere zeigt

Themenliste mit Suchintention: [CONTENT-PLAN.md](./CONTENT-PLAN.md)

## eBay-Aktionen einpflegen

Kurzform, ausführlich in [EBAY-SETUP.md](./EBAY-SETUP.md): Link im EPN-Dashboard mit Location
„eBay DE" kopieren, Eintrag in `data/ebay-events.json` mit Titel und `expiresAt` ergänzen,
`npm run check`. Abgelaufene Einträge blendet die Seite automatisch aus.

## Prüfen und testen

```bash
npm run check   # Daten, Struktur, Recht, Compliance
npm test        # Regel-Logik
```

`npm run check` läuft automatisch als `prebuild` und stoppt bei: Links auf den falschen
Marktplatz, unbekanntem Tag, doppelten ASINs, Preisen ohne API-Quelle oder älter als 24 h,
gefüllten Bewertungsfeldern, Preisangaben im Ratgeber-Text, Amazon-Links ohne `rel="sponsored"`,
Inline-Links auf nicht vorhandene Produkte, internen Links ohne Route, Ratgeber-Slugs ohne Ordner
und offenen Platzhaltern in Impressum oder Datenschutz.

## Warum keine Preise angezeigt werden

Siehe [COMPLIANCE.md](./COMPLIANCE.md). Kurz: Preise dürfen nur aus der Creators API kommen und
maximal 24 h alt sein, und der API-Zugang setzt 10 qualifizierte Verkäufe in 30 Tagen voraus.

## Stand und nächste Schritte

[STATUS.md](./STATUS.md)

## Neue Produkte per Excel einreichen

`vorlagen/DealAdler_Produkt-Vorlage.xlsx` – drei Tabellenblätter (Amazon, eBay-Einzelangebote,
eBay-Rabattaktionen). Ausgefüllt zurückschicken, ich übernehme die Einträge dann in
`deals.source.json` bzw. `ebay-events.json` und baue die Daten.
